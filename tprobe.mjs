import puppeteer from "puppeteer-core";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox"]});
const p=await b.newPage(); await p.setViewport({width:1440,height:900});
await p.goto("http://localhost:4190/elara/",{waitUntil:"networkidle2"});
console.log(await p.evaluate(()=>{
  const r=e=>{if(!e)return null;const b=e.getBoundingClientRect();const c=getComputedStyle(e);
    return {top:Math.round(b.top),bot:Math.round(b.bottom),h:Math.round(b.height),txt:(e.textContent||"").slice(0,18),lh:c.lineHeight,fs:c.fontSize,ov:c.overflow,mt:c.marginTop,mb:c.marginBottom};};
  const t=document.querySelector(".eh__title"), l=document.querySelector(".eh__line");
  return JSON.stringify({title:r(t),line:r(l),copy:r(document.querySelector(".eh__copy")),nTitles:document.querySelectorAll(".eh__title").length,nLines:document.querySelectorAll(".eh__line").length},null,1);
}));
await b.close();
