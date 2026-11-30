import { chromium } from 'playwright';
import fs from 'fs';
const [,, mode, out, ...ts] = process.argv;
const b = await chromium.launch();
const p = await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+process.cwd()+'/video.html'); await p.evaluate(()=>document.fonts.ready);
await p.waitForFunction(()=>[...document.images].every(i=>i.complete));
if(mode==='stills'){ for(const t of ts){ await p.evaluate(t=>render(+t),t); await p.screenshot({path:`${out}/t${t}.png`}); } }
else { const fps=30,n=18*fps; fs.mkdirSync(out,{recursive:true});
 for(let i=0;i<n;i++){ await p.evaluate(t=>render(t),i/fps); await p.screenshot({path:`${out}/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:94}); } }
await b.close();
