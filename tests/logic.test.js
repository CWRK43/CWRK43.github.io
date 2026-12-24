'use strict';
const fs=require('fs'), path=require('path'), assert=require('assert');
const root=path.join(__dirname,'..');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const css=fs.readFileSync(path.join(root,'styles.css'),'utf8');
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
let n=0; const ok=(name,fn)=>{fn();n++;console.log('ok -',name);};

/* Evaluate only the data part of app.js in a sandbox. */
const dataPart=app.split('function esc')[0];
const sandbox={};
new Function('sandbox', dataPart+';sandbox.UI=UI;sandbox.NEEDS=NEEDS;sandbox.TOOLS=TOOLS;')(sandbox);
const {UI,NEEDS,TOOLS}=sandbox;

ok('eleven tools, unique ids',()=>{assert.strictEqual(TOOLS.length,11);assert.strictEqual(new Set(TOOLS.map(t=>t.id)).size,11);});
ok('every tool url is https cwrk43',()=>{for(const t of TOOLS){assert.ok(t.url.startsWith('https://'),t.id);assert.ok(t.url.toLowerCase().includes('cwrk43'),t.id);}});
ok('UI keys match EN/FA',()=>{assert.deepStrictEqual(Object.keys(UI.en).sort(),Object.keys(UI.fa).sort());});
ok('every data-i18n key exists in both languages',()=>{
  const keys=[...html.matchAll(/data-i18n="([^"]+)"/g)].map(m=>m[1]);
  assert.ok(keys.length>15);
  for(const k of keys){assert.ok(UI.en[k], 'en '+k);assert.ok(UI.fa[k],'fa '+k);}
});
ok('each tool guide complete in both languages',()=>{
  for(const t of TOOLS)for(const l of ['en','fa']){
    const c=t[l];assert.ok(c,'missing '+t.id+' '+l);
    for(const f of ['name','tag','what','example','safety'])assert.ok(c[f]&&c[f].length>3,t.id+' '+l+' '+f);
    assert.ok(c.steps.length>=4,t.id+' steps');
    assert.ok(c.faq.length>=3,t.id+' faq');
    for(const s of c.steps)assert.ok(s.length>10);
    for(const f of c.faq){assert.ok(f[0].length>5&&f[1].length>10);}
  }
});
ok('needs point at real tools, bilingual',()=>{
  const ids=new Set(TOOLS.map(t=>t.id));
  assert.strictEqual(NEEDS.length,11);
  for(const nd of NEEDS){assert.ok(ids.has(nd.tool));assert.ok(nd.en[0]&&nd.fa[0]);}
});
ok('persian content actually contains persian script',()=>{
  for(const t of TOOLS)assert.ok(/[\u0600-\u06FF]/.test(t.fa.what),t.id);
  assert.ok(/[\u0600-\u06FF]/.test(UI.fa.heroTitle));
});
ok('no placeholder or lorem text',()=>{assert.ok(!/lorem|TODO|placeholder/i.test(app+html));});
ok('service worker only deletes own caches',()=>{
  assert.ok(sw.includes("startsWith('cwrk43site-')"));
  assert.ok(!/filter\(k=>k!==CACHE\)/.test(sw));
});
ok('accessibility basics in css/html',()=>{
  assert.ok(css.includes(':focus-visible'));
  assert.ok(html.includes('class="skip"'));
  assert.ok(html.includes('aria-pressed'));
  assert.ok(css.includes('min-height:44px')||css.includes('min-height:48px'));
});
ok('manifest valid with 192/512 icons',()=>{
  const m=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8'));
  const sizes=m.icons.map(i=>i.sizes).join(' ');
  assert.ok(sizes.includes('192x192')&&sizes.includes('512x512'));
  for(const i of m.icons)assert.ok(fs.existsSync(path.join(root,i.src)),i.src);
});
ok('shell files exist and referenced',()=>{
  for(const f of ['index.html','styles.css','app.js','sw.js','icon.svg','icon-180.png'])assert.ok(fs.existsSync(path.join(root,f)),f);
  assert.ok(html.includes('styles.css')&&html.includes('app.js'));
});
ok('no external requests in markup',()=>{
  assert.ok(!/(src|href)="https?:\/\/(?!cwrk43\.github\.io|github\.com\/CWRK43)/.test(html));
  assert.ok(html.includes("default-src 'self'"));
});
ok('language persisted under own key, rtl handled',()=>{
  assert.ok(app.includes('cwrk43-site-lang'));
  assert.ok(app.includes("lang==='fa' ? 'rtl' : 'ltr'"));
});

ok('no inline styles conflicting with CSP',()=>{assert.ok(!app.includes('style="'));});
ok('root service worker only handles own shell paths',()=>{assert.ok(sw.includes("own.has(url.pathname)"));});
ok('mobile grid cannot overflow at 320px',()=>{assert.ok(css.includes('minmax(min(300px,100%),1fr)'));});
ok('secretscan guide covers real first run',()=>{
  const sc=TOOLS.find(t=>t.id==='secretscan');
  for(const l of ['en','fa']){const all=sc[l].steps.join(' ');
    assert.ok(all.includes('Downloads'));assert.ok(all.includes('chmod +x'));}
  assert.ok(sc.en.steps.join(' ').includes('SmartScreen'));
});
console.log(n+' tests passed');

ok('studio and linklens guides honest',()=>{
  const st=TOOLS.find(t=>t.id==='secretscan-studio'), ll=TOOLS.find(t=>t.id==='linklens');
  assert.ok(st&&ll); assert.strictEqual(ll.url,'https://cwrk43.github.io/linklens/');
  for(const l of ['en','fa']){assert.ok(st[l].safety.length>50);assert.ok(ll[l].safety.length>50);}
  assert.ok(!/seven|Seven/.test(app+html));
});
ok('filevault and chess guides honest, count eleven everywhere',()=>{
  const fv=TOOLS.find(t=>t.id==='filevault'), ch=TOOLS.find(t=>t.id==='chess-engine');
  assert.ok(fv&&ch);
  assert.strictEqual(fv.url,'https://cwrk43.github.io/filevault/');
  assert.strictEqual(ch.url,'https://cwrk43.github.io/chess-engine/');
  for(const l of ['en','fa']){
    assert.ok(fv[l].safety.length>50&&ch[l].safety.length>50);
    assert.ok(fv[l].steps.join(' ').includes('.fvlt'));
    assert.ok(ch[l].steps.join(' ').includes('PGN'));
  }
  assert.ok(/gone forever/.test(fv.en.safety));
  assert.ok(/unsigned/.test(fv.en.safety)&&/unsigned/.test(ch.en.safety));
  assert.ok(/Beginner/.test(ch.en.what)&&/Master/.test(ch.en.what));
  const manifest=fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8');
  assert.ok(!/\bnine\b/i.test(app+html+manifest));
  assert.ok(!app.includes('نه ابزار'));
  assert.ok(sw.includes('cwrk43site-v3'));
});
