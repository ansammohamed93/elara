import puppeteer from "puppeteer-core";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox"]});
const p=await b.newPage();
await p.setViewport({width:390,height:844});
await p.goto("http://localhost:4190/elara/treatments",{waitUntil:"networkidle2"});
const out=await p.evaluate(()=>{
  const h=document.querySelector(".header");
  const small=h.querySelector(".header__name small");
  const book=h.querySelector(".header__book");
  return {
    html: h.innerHTML.replace(/\s+/g," ").slice(0,600),
    small: small && {text: small.textContent, display: getComputedStyle(small).display},
    book: book && {text: book.textContent, display: getComputedStyle(book).display, cls: book.className},
  };
});
console.log(JSON.stringify(out,null,1));
await b.close();
