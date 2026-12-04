package com.miru.plus.app;

import android.Manifest;
import android.app.Activity;
import android.app.TimePickerDialog;
import android.content.Intent;
import android.content.pm.ShortcutInfo;
import android.content.pm.ShortcutManager;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.Icon;
import android.net.ConnectivityManager;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.Switch;
import android.widget.TextView;
import android.widget.Toast;

import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import java.util.Locale;

/** 原生「App 设置」页（2026-12-01）。从网页「我的 → App 设置与每日提醒」（链接 miru-app://settings）或桌面长按图标的快捷方式进入。
 *  这一页全部是原生界面，不是网页：每日剧情提醒（开关 / 时间 / 发一条试试）、把「继续故事」固定到桌面、系统分享、网络状态、版本号。 */
public class NativeHub extends Activity {
    private static final int BG = Color.rgb(0x14, 0x0B, 0x16), CARD = Color.rgb(0x22, 0x15, 0x26), FG = Color.rgb(0xF2, 0xEC, 0xF4), MUTE = Color.rgb(0xB3, 0xA6, 0xB8), ACC = Color.rgb(0xA0, 0x7B, 0xFF);
    private boolean zh;
    private TextView timeTv;
    private Switch sw;

    private int dp(float v) { return (int) TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()); }
    private String L(String z, String e) { return zh ? z : e; }

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        zh = "zh".equals(Locale.getDefault().getLanguage());
        try { getWindow().setStatusBarColor(BG); getWindow().setNavigationBarColor(BG); } catch (Throwable ignore) {}
        ScrollView sv = new ScrollView(this);
        sv.setBackgroundColor(BG);
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setPadding(dp(18), dp(18), dp(18), dp(28));
        sv.addView(root);
        setContentView(sv);
        ViewCompat.setOnApplyWindowInsetsListener(sv, (v, ins) -> {
            Insets s = ins.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
            v.setPadding(s.left, s.top, s.right, s.bottom);
            return WindowInsetsCompat.CONSUMED;
        });

        root.addView(text(L("MIRU · App 设置", "MIRU · App settings"), 24, FG, true));
        TextView sub = text(L("这些是安装版 App 才有的功能", "Features only in the installed app"), 13.5f, MUTE, false);
        sub.setPadding(0, dp(4), 0, dp(14));
        root.addView(sub);

        LinearLayout c1 = card(root);
        LinearLayout r1 = new LinearLayout(this); r1.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout t1 = new LinearLayout(this); t1.setOrientation(LinearLayout.VERTICAL);
        t1.addView(text(L("🔔 每日剧情提醒", "🔔 Daily story reminder"), 16.5f, FG, true));
        t1.addView(text(L("每天提醒你回来看下一章，点通知直接回到故事", "A daily nudge to come back — tap it to jump straight into your story"), 13, MUTE, false));
        r1.addView(t1, new LinearLayout.LayoutParams(0, -2, 1));
        sw = new Switch(this);
        sw.setChecked(Reminder.enabled(this));
        sw.setOnCheckedChangeListener((v, on) -> { Reminder.set(this, on, Reminder.hour(this), Reminder.minute(this)); if (on) askPermission(); });
        r1.addView(sw);
        c1.addView(r1);
        timeTv = text("", 14.5f, ACC, true);
        timeTv.setPadding(0, dp(12), 0, dp(4));
        timeTv.setOnClickListener(v -> new TimePickerDialog(this, (tp, hh, mm) -> { Reminder.set(this, true, hh, mm); sw.setChecked(true); paintTime(); askPermission(); }, Reminder.hour(this), Reminder.minute(this), true).show());
        c1.addView(timeTv);
        paintTime();
        c1.addView(button(L("发一条试试", "Send a test"), v -> { askPermission(); if (Reminder.canNotify(this)) { boolean was = Reminder.enabled(this); if (!was) Reminder.set(this, true, Reminder.hour(this), Reminder.minute(this)); Reminder.show(this); if (!was) Reminder.set(this, false, Reminder.hour(this), Reminder.minute(this)); } else toast(L("请先允许 MIRU 发送通知", "Please allow MIRU to send notifications")); }));

        LinearLayout c2 = card(root);
        c2.addView(text(L("📌 把「继续故事」固定到桌面", "📌 Pin \"Continue story\" to your home screen"), 16.5f, FG, true));
        c2.addView(text(L("桌面上多一个图标，点一下直接回到你在看的故事。长按 MIRU 图标也能看到快捷入口。", "One tap from your home screen back to the story you're reading. Long-press the MIRU icon for more shortcuts."), 13, MUTE, false));
        c2.addView(button(L("固定到桌面", "Pin to home screen"), v -> pin()));

        LinearLayout c3 = card(root);
        c3.addView(text(L("💌 分享 MIRU 给朋友", "💌 Share MIRU with a friend"), 16.5f, FG, true));
        c3.addView(text(L("用手机自带的分享面板，发到微信、短信、Instagram 都行", "Use your phone's share sheet: messages, Instagram, anywhere"), 13, MUTE, false));
        c3.addView(button(L("分享", "Share"), v -> share()));

        LinearLayout c4 = card(root);
        boolean online = online();
        c4.addView(text(online ? L("📶 网络正常", "📶 Online") : L("📴 现在离线", "📴 You're offline"), 16.5f, FG, true));
        c4.addView(text(L("离线时也能打开 App，看已经加载过的故事；联网后自动同步进度。", "Offline, the app still opens the stories you've already loaded; progress syncs when you're back online."), 13, MUTE, false));

        TextView ver = text("MIRU " + BuildConfig.VERSION_NAME + " · " + BuildConfig.STORE, 12.5f, MUTE, false);
        ver.setPadding(0, dp(14), 0, dp(10));
        ver.setGravity(Gravity.CENTER);
        root.addView(ver);
        root.addView(button(L("回到 MIRU", "Back to MIRU"), v -> back()));
    }

    private void paintTime() {
        timeTv.setText(String.format(Locale.US, L("提醒时间 %02d:%02d  ›", "Reminder time %02d:%02d  ›"), Reminder.hour(this), Reminder.minute(this)));
    }

    private void askPermission() {
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != android.content.pm.PackageManager.PERMISSION_GRANTED) {
            try { requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 5); } catch (Throwable ignore) {}
        }
    }

    private void pin() {
        try {
            if (Build.VERSION.SDK_INT >= 26) {
                ShortcutManager sm = getSystemService(ShortcutManager.class);
                if (sm != null && sm.isRequestPinShortcutSupported()) {
                    Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse("https://miru.plus/?src=pin")).setClass(this, MiruLauncher.class);
                    ShortcutInfo si = new ShortcutInfo.Builder(this, "pin_continue")
                            .setShortLabel(L("继续故事", "Continue"))
                            .setLongLabel(L("继续我的故事", "Continue my story"))
                            .setIcon(Icon.createWithResource(this, R.mipmap.ic_launcher))
                            .setIntent(i).build();
                    sm.requestPinShortcut(si, null);
                    return;
                }
            }
        } catch (Throwable ignore) {}
        toast(L("这台手机的桌面不支持固定快捷方式", "This launcher doesn't support pinned shortcuts"));
    }

    private void share() {
        try {
            Intent s = new Intent(Intent.ACTION_SEND).setType("text/plain")
                    .putExtra(Intent.EXTRA_SUBJECT, "MIRU")
                    .putExtra(Intent.EXTRA_TEXT, L("我在 MIRU 玩互动故事，你也来试试：https://miru.plus/?src=share", "I'm playing interactive stories on MIRU — try it: https://miru.plus/?src=share"));
            startActivity(Intent.createChooser(s, L("分享 MIRU", "Share MIRU")));
        } catch (Throwable t) { toast(L("没有可以分享的应用", "No app available to share")); }
    }

    private void back() {
        if (isTaskRoot()) {
            try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://miru.plus/?src=hub")).setClass(this, MiruLauncher.class)); } catch (Throwable ignore) {}
        }
        finish();
    }

    private boolean online() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE);
            if (cm == null) return true;
            if (Build.VERSION.SDK_INT >= 23) {
                NetworkCapabilities nc = cm.getNetworkCapabilities(cm.getActiveNetwork());
                return nc != null && nc.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
            }
            android.net.NetworkInfo ni = cm.getActiveNetworkInfo();
            return ni != null && ni.isConnected();
        } catch (Throwable t) { return true; }
    }

    private void toast(String s) { Toast.makeText(this, s, Toast.LENGTH_SHORT).show(); }

    private TextView text(String s, float sp, int color, boolean bold) {
        TextView t = new TextView(this);
        t.setText(s); t.setTextSize(TypedValue.COMPLEX_UNIT_SP, sp); t.setTextColor(color);
        t.setLineSpacing(0, 1.25f);
        if (bold) t.setTypeface(Typeface.DEFAULT_BOLD);
        return t;
    }

    private LinearLayout card(LinearLayout root) {
        LinearLayout c = new LinearLayout(this);
        c.setOrientation(LinearLayout.VERTICAL);
        c.setPadding(dp(16), dp(14), dp(16), dp(14));
        GradientDrawable g = new GradientDrawable(); g.setColor(CARD); g.setCornerRadius(dp(16)); g.setStroke(dp(1), Color.argb(40, 255, 255, 255));
        c.setBackground(g);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2); lp.bottomMargin = dp(12);
        root.addView(c, lp);
        return c;
    }

    private Button button(String s, View.OnClickListener l) {
        Button b = new Button(this);
        b.setText(s); b.setAllCaps(false); b.setTextColor(Color.WHITE); b.setTextSize(TypedValue.COMPLEX_UNIT_SP, 14.5f);
        GradientDrawable g = new GradientDrawable(GradientDrawable.Orientation.LEFT_RIGHT, new int[]{Color.rgb(0xA0, 0x7B, 0xFF), Color.rgb(0xFF, 0x7F, 0xB0)});
        g.setCornerRadius(dp(22));
        b.setBackground(g);
        b.setOnClickListener(l);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, dp(44)); lp.topMargin = dp(12);
        b.setLayoutParams(lp);
        return b;
    }
}
