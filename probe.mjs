import puppeteer from "puppeteer-core";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox"]});
const p=await b.newPage();
await p.setViewport({width:390,height:844});
await p.goto("http://localhost:4190/elara/skinlab",{waitUntil:"networkidle2"});
console.log(JSON.stringify(await p.evaluate(()=>{
  const vw=document.documentElement.clientWidth;
  const bad=[];
  document.querySelectorAll("main *").forEach(el=>{
    const r=el.getBoundingClientRect();
    if(r.width>vw+1||r.right>vw+1||r.left<-1) bad.push({t:el.tagName+"."+(el.className||"").toString().slice(0,40),w:Math.round(r.width),l:Math.round(r.left),r:Math.round(r.right)});
  });
  return {vw, sw:document.documentElement.scrollWidth, bad:bad.slice(0,12)};
}),null,1));
await b.close();
