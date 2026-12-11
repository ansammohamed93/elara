import puppeteer from "puppeteer-core";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox"]});
const p=await b.newPage();
await p.setViewport({width:390,height:844});
await p.goto("http://localhost:4190/elara/skinlab",{waitUntil:"networkidle2"});
console.log(JSON.stringify(await p.evaluate(()=>{
  const g=s=>{const e=document.querySelector(s); if(!e) return null; const r=e.getBoundingClientRect(); const c=getComputedStyle(e);
    return {s, l:Math.round(r.left), r:Math.round(r.right), w:Math.round(r.width), pl:c.paddingLeft, pr:c.paddingRight, ml:c.marginLeft, mr:c.marginRight, dir:c.direction, sw:e.scrollWidth, cw:e.clientWidth};};
  return [g("main"),g(".page"),g(".pagehead"),g(".pagehead h1"),g(".pagehead .eyebrow"),g(".pagehead p")].filter(Boolean);
}),null,1));
await b.close();
