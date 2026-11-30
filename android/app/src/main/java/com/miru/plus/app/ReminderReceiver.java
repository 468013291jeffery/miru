package com.miru.plus.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** 每日提醒的闹钟到点 → 发通知；手机重启 / App 更新后 → 把闹钟重新排上（系统会清掉旧闹钟）。 */
public class ReminderReceiver extends BroadcastReceiver {
    static final String FIRE = "com.miru.plus.app.REMIND";

    @Override
    public void onReceive(Context c, Intent i) {
        String a = i == null ? null : i.getAction();
        if (FIRE.equals(a)) Reminder.show(c);
        else Reminder.schedule(c);
    }
}
