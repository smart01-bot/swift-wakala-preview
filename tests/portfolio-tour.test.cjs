'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const css=fs.readFileSync(path.join(root,'styles.css'),'utf8');

assert.match(app,/portfolioTourActive=qs\.get\('portfolioTour'\)==='1'/);
assert.match(app,/next\.screen=portfolioTourActive\?'home':'splash'/);
assert.match(app,/ui\.bannerIndex=\(ui\.bannerIndex\+1\)%3/);
assert.match(app,/if\(s\.screen!=='home'\|\|s\.role!=='agent'\)/);
assert.match(app,/pointerdown/);
assert.match(app,/keydown/);
assert.match(app,/prefers-reduced-motion/);
assert.doesNotMatch(app,/data-pause-preview-tour|portfolioTourBadge|tourSteps/);
assert.match(css,/swiftBannerIn/);

const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.match(html,/app\.js\?v=20261128-banner-tour-1/);
console.log('Swift Wakala restrained portfolio-mode checks passed.');
