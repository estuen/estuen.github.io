set -x
O=/tmp/d; mkdir -p $O
B=$(ls -d $ANDROID_HOME/build-tools/* | tail -1); $B/apksigner verify --verbose --print-certs kulube.apk > $O/imza.txt 2>&1
adb shell 'echo "chrome --disable-fre --no-default-browser-check --no-first-run --disable-notification-permission-prompt" > /data/local/tmp/chrome-command-line'
adb shell am set-debug-app --persistent com.android.chrome
adb shell dumpsys package com.android.chrome | grep versionName > $O/chrome.txt
adb install kulube.apk > $O/kur.txt 2>&1
sleep 12; adb shell pm verify-app-links --re-verify io.github.estuen.kulube; sleep 15
adb shell pm get-app-links io.github.estuen.kulube > $O/baglanti.txt
r(){ adb exec-out screencap -p > $O/$1.png; }
ac(){ adb shell monkey -p io.github.estuen.kulube -c android.intent.category.LAUNCHER 1; }
ac; sleep 4; r 0-acilis; sleep 36; r 1-ilk; adb shell dumpsys activity activities | grep -E "topResumed|ResumedActivity" > $O/ust.txt
adb shell am force-stop com.android.chrome; ac; sleep 25; r 2-ikinci
adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 1; sleep 6; r 3-yan; adb shell settings put system user_rotation 0
adb shell svc wifi disable; adb shell svc data disable; sleep 4; adb shell ping -c1 -W3 estuen.github.io > $O/ag.txt 2>&1
adb shell am force-stop com.android.chrome; ac; sleep 25; r 4-internetsiz
adb shell dumpsys package io.github.estuen.kulube | grep -E "versionName|targetSdk|minSdk" > $O/surum.txt
adb logcat -d | grep -iE "kulube|TWA|digital.?asset|OriginVerif" | tail -40 > $O/log.txt
true
