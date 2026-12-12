// CI (nhánh beta): biến app thành "LYNE Beta" — app riêng cài song song với bản ổn định.
// Đổi tên, mã gói (.beta), scheme, icon có nhãn BETA, phiên bản/runtime beta và kênh cập nhật "beta".
const fs = require('fs');
const VERSION = '1.0.0'; // tăng khi beta đổi code native (runtime đi theo số này)
const j = JSON.parse(fs.readFileSync('app.json', 'utf8'));
const e = j.expo;
e.name = 'LYNE Beta';
e.version = VERSION;
e.runtimeVersion = VERSION;
e.scheme = ['lyne', 'lyne-beta'];
e.icon = './assets/beta/icon.png';
e.ios.bundleIdentifier = 'com.sixseriess.lyne.beta';
e.android.package = 'com.sixseriess.lyne.beta';
e.android.adaptiveIcon.foregroundImage = './assets/beta/android-icon-foreground.png';
// OTA updates remain disabled until a LYNE-owned EAS project is configured.
fs.writeFileSync('app.json', JSON.stringify(j, null, 2) + '\n');
console.log(`LYNE Beta ${VERSION} · ${e.ios.bundleIdentifier} · kênh beta`);
