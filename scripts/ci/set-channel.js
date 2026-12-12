// CI: update channel metadata only when a LYNE-owned EAS project has been configured.
const fs = require('fs');
const ch = process.argv[2];
if (!ch) throw new Error('missing channel name');
const j = JSON.parse(fs.readFileSync('app.json', 'utf8'));
if (!j.expo.updates || !j.expo.updates.url || !j.expo.extra?.eas?.projectId) {
  console.log('Skipping EAS channel update: configure a LYNE-owned EAS project first.');
  process.exit(0);
}
j.expo.updates.requestHeaders = { ...(j.expo.updates.requestHeaders ?? {}), 'expo-channel-name': ch };
fs.writeFileSync('app.json', JSON.stringify(j, null, 2) + '\n');
console.log(`Update channel: ${ch} · version ${j.expo.version}`);
