(() => {
 const c=window.SITE_CONFIG||{};
 document.getElementById("year").textContent=new Date().getFullYear();
 document.getElementById("version").textContent=c.VERSION||"سيُعلن لاحقاً";
 const b=document.getElementById("downloadBtn"),s=document.getElementById("downloadStatus");
 if(c.APK_URL&&/^https:\/\//i.test(c.APK_URL)){b.href=c.APK_URL;b.target="_blank";b.rel="noopener noreferrer";b.classList.remove("disabled");b.removeAttribute("aria-disabled");b.textContent="تحميل تطبيق Android ⇩";s.textContent="نزّل النسخة الرسمية من هذا الرابط."}
 if(c.SUPPORT_EMAIL){const a=document.getElementById("support");a.href="mailto:"+c.SUPPORT_EMAIL}
 const m=document.querySelector(".menu"),n=document.getElementById("nav");
 m.addEventListener("click",()=>n.classList.toggle("open"));
 n.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>n.classList.remove("open")));
})();