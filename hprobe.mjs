import puppeteer from "puppeteer-core";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox"]});
const p=await b.newPage(); await p.setViewport({width:1440,height:900});
await p.goto("http://localhost:4190/elara/skinlab",{waitUntil:"networkidle2"});
await p.evaluate(()=>window.scrollTo(0,760)); await new Promise(r=>setTimeout(r,900));
console.log(await p.evaluate(()=>{const h=document.querySelector(".header");const c=getComputedStyle(h);return JSON.stringify({cls:h.className,bg:c.backgroundColor,bb:c.borderBottomColor,pos:c.position});}));
await b.close();
