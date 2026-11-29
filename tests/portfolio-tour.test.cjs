'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const css=fs.readFileSync(path.join(root,'minimal.css'),'utf8');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const readme=fs.readFileSync(path.join(root,'README.md'),'utf8');

assert.doesNotThrow(()=>new vm.Script(app,{filename:'app.js'}));
assert.match(app,/portfolioTourActive=qs\.get\('portfolioTour'\)==='1'/);
assert.match(app,/next\.screen=portfolioTourActive\?'home':'splash'/);
assert.match(app,/ui\.bannerIndex=\(ui\.bannerIndex\+1\)%3/);
assert.match(app,/if\(s\.screen!=='home'\|\|s\.role!=='agent'\)/);
assert.match(app,/pointerdown/);
assert.match(app,/keydown/);
assert.match(app,/prefers-reduced-motion/);
assert.doesNotMatch(app,/data-pause-preview-tour|portfolioTourBadge|tourSteps/);

for(const feature of [
  'function networkLogo','data-action="notifications"','native-header-title',
  'native-statusbar','native-activity-chart','native-history-row',
  'native-profile-row','native-saved-network','data-action="view-history"'
]) assert.ok(app.includes(feature),'missing source-aligned app feature: '+feature);

assert.match(css,/\.native-app \.app-nav/);
assert.match(css,/\.native-exchange-hero/);
assert.match(css,/\.native-activity/);
assert.match(css,/\.native-endpoint-copy/);
assert.match(css,/\.native-history-row/);
assert.match(css,/\.native-profile-head/);
assert.match(css,/prefers-reduced-motion:reduce/);
let depth=0;
for(const ch of css){if(ch==='{')depth++;if(ch==='}')depth--;assert.ok(depth>=0,'CSS closing brace without opening brace');}
assert.equal(depth,0,'CSS braces should balance');

assert.match(html,/minimal\.css\?v=20261129-native-source-1/);
assert.match(html,/app\.js\?v=20261129-native-source-1/);
assert.match(readme,/Main-Implementation/);
assert.match(readme,/browser adaptation/i);
assert.match(readme,/does not connect to authentication, APIs, provider services or live accounts/i);

console.log('Swift Wakala source-alignment and portfolio-tour checks passed.');
