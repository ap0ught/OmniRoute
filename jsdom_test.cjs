const { JSDOM } = require('jsdom');
const fs = require('fs');
const html = fs.readFileSync('/home/cmayfield/QudHUD/hud.html','utf8');
const dom = new JSDOM(html, {
  url: 'file:///home/cmayfield/QudHUD/hud.html',
  resources: 'usable',
  runScripts: 'dangerously',
  beforeParse(window) {
    window.console.error = (...a) => console.log('JSERROR', ...a);
    window.console.warn = (...a) => console.log('JSWARN', ...a);
  }
});
setTimeout(() => {
  console.log('DONE');
  console.log('body class:', dom.window.document.body.className);
}, 3000);
