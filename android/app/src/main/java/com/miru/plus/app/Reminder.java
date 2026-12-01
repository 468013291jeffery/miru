package com.miru.plus.app;

import android.Manifest;
import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;

import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;

import java.util.Calendar;
import java.util.Locale;

/** 每日剧情提醒（2026-12-01，原生功能）。
 *  Uptodown 审核说「只是网页壳」不收 —— 这一块是只有安装包才有的功能：每天在玩家选的时间（默认晚上 8 点）
 *  发一条本地通知「今晚的故事在等你」，点开直接回到 MIRU。不联网、不追踪，开关和时间都在原生「App 设置」页（NativeHub）。
 *  用系统闹钟（AlarmManager，非精确，不需要额外权限）；重启手机 / 更新 App 后由 ReminderReceiver 重新排上。 */
public final class Reminder {
    static final String CH = "daily_story";
    private static final String P = "miru_native";

    private Reminder() {}

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences(P, Context.MODE_PRIVATE); }
    static boolean enabled(Context c) { return prefs(c).getBoolean("remind_on", true); }
    static int hour(Context c) { return prefs(c).getInt("remind_h", 20); }
    static int minute(Context c) { return prefs(c).getInt("remind_m", 0); }

    static void set(Context c, boolean on, int h, int m) {
        prefs(c).edit().putBoolean("remind_on", on).putInt("remind_h", h).putInt("remind_m", m).apply();
        schedule(c);
    }

    private static PendingIntent alarmIntent(Context c) {
        Intent i = new Intent(c, ReminderReceiver.class).setAction(ReminderReceiver.FIRE);
        return PendingIntent.getBroadcast(c, 7, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static void schedule(Context c) {
        try {
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            if (am == null) return;
            PendingIntent pi = alarmIntent(c);
            am.cancel(pi);
            if (!enabled(c)) return;
            Calendar t = Calendar.getInstance();
            t.set(Calendar.HOUR_OF_DAY, hour(c));
            t.set(Calendar.MINUTE, minute(c));
            t.set(Calendar.SECOND, 0);
            t.set(Calendar.MILLISECOND, 0);
            if (t.getTimeInMillis() <= System.currentTimeMillis() + 60_000L) t.add(Calendar.DAY_OF_YEAR, 1);
            am.setInexactRepeating(AlarmManager.RTC_WAKEUP, t.getTimeInMillis(), AlarmManager.INTERVAL_DAY, pi);
        } catch (Throwable ignore) {}
    }

    static boolean zh() {
        String l = Locale.getDefault().getLanguage();
        return "zh".equals(l);
    }

    static void ensureChannel(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        try {
            NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null || nm.getNotificationChannel(CH) != null) return;
            NotificationChannel ch = new NotificationChannel(CH, zh() ? "每日剧情提醒" : "Daily story reminder", NotificationManager.IMPORTANCE_DEFAULT);
            ch.setDescription(zh() ? "每天提醒你回来看故事的下一章" : "A daily nudge to come back for the next chapter");
            nm.createNotificationChannel(ch);
        } catch (Throwable ignore) {}
    }

    static boolean canNotify(Context c) {
        if (Build.VERSION.SDK_INT >= 33 && c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return false;
        return NotificationManagerCompat.from(c).areNotificationsEnabled();
    }

    private static final String[][] LINES = {
        {"今晚的故事在等你", "他们还记得你上次说的话。回来看看下一章吧。"},
        {"有人在等你回复", "你离开之后，故事里的人一直没睡。"},
        {"新的一天，新的一章", "今天的免费次数已经刷新了。"},
    };
    private static final String[][] LINES_EN = {
        {"Your story is waiting tonight", "They still remember what you said last time. Come back for the next chapter."},
        {"Someone's waiting for your reply", "Since you left, nobody in the story has slept."},
        {"New day, new chapter", "Your free turns for today have refreshed."},
    };

    static void show(Context c) {
        try {
            if (!enabled(c) || !canNotify(c)) return;
            ensureChannel(c);
            int k = (int) ((System.currentTimeMillis() / 86_400_000L) % LINES.length);
            String[] s = zh() ? LINES[k] : LINES_EN[k];
            Intent open = new Intent(Intent.ACTION_VIEW, Uri.parse("https://miru.plus/?src=remind")).setClass(c, MiruLauncher.class)
                    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            PendingIntent pi = PendingIntent.getActivity(c, 8, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            NotificationCompat.Builder b = new NotificationCompat.Builder(c, CH)
                    .setSmallIcon(R.drawable.ic_stat_miru)
                    .setContentTitle(s[0])
                    .setContentText(s[1])
                    .setStyle(new NotificationCompat.BigTextStyle().bigText(s[1]))
                    .setColor(0xFFA07BFF)
                    .setAutoCancel(true)
                    .setContentIntent(pi)
                    .setPriority(NotificationCompat.PRIORITY_DEFAULT);
            NotificationManagerCompat.from(c).notify(1001, b.build());
        } catch (Throwable ignore) {}
    }
}
