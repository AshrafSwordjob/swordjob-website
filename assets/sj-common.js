(function(){
  var SJ = window.SJ || {};
  var D = document.documentElement;
  SJ.lang = function(){ return D.lang === "en" ? "en" : "ar"; };
  SJ.L = function(ar, en){ return SJ.lang() === "en" ? en : ar; };
  SJ.wa = function(text){ return "https://wa.me/" + (SJ.whatsapp||"201044811966") + "?text=" + encodeURIComponent(text); };
  SJ.fmt = function(n){ return (Math.round(n*100)/100).toLocaleString("en-US",{maximumFractionDigits:2}); };
  SJ.egp = function(n){ return SJ.fmt(n) + SJ.L(" جنيه"," EGP"); };
  SJ.esc = function(t){ return String(t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}); };
  SJ.payHtml = function(amount){
    var L = SJ.L, h = "";
    if (SJ.instapay || SJ.vfcash){
      h += "<p><b>" + L("حوّل ","Transfer ") + (amount ? SJ.egp(amount) : L("المبلغ","the amount")) + L(" على:"," to:") + "</b></p><ul>";
      if (SJ.instapay) h += "<li>InstaPay: <b dir='ltr'>" + SJ.instapay + "</b></li>";
      if (SJ.vfcash) h += "<li>" + L("فودافون كاش","Vodafone Cash") + ": <b dir='ltr'>" + SJ.vfcash + "</b></li>";
      h += "</ul><p class='small muted'>" + L("وبعدها ابعت صورة التحويل في نفس محادثة الواتساب.","Then send a screenshot of the transfer in the same WhatsApp chat.") + "</p>";
    } else {
      h += "<p>" + L("هنبعتلك بيانات الدفع على الواتساب فورًا.","We will send you the payment details on WhatsApp right away.") + "</p>";
    }
    return h;
  };
  SJ.orderId = function(prefix){ var d=new Date(); return prefix + "-" + String(d.getFullYear()).slice(2) + ("0"+(d.getMonth()+1)).slice(-2) + ("0"+d.getDate()).slice(-2) + "-" + Math.floor(1000+Math.random()*9000); };
  SJ.store = { get:function(k,d){ try{ var v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } }, set:function(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} } };
  SJ.setLang = function(l){
    D.lang = l; D.dir = l === "ar" ? "rtl" : "ltr";
    var t = D.getAttribute("data-title-" + l); if (t) document.title = t;
    document.querySelectorAll("option[data-en]").forEach(function(o){ if(!o.hasAttribute("data-ar")) o.setAttribute("data-ar", o.textContent); o.textContent = o.getAttribute(l==="en"?"data-en":"data-ar"); });
    document.querySelectorAll("[data-en-ph]").forEach(function(i){ if(!i.hasAttribute("data-ar-ph")) i.setAttribute("data-ar-ph", i.placeholder); i.placeholder = i.getAttribute(l==="en"?"data-en-ph":"data-ar-ph"); });
    var b = document.getElementById("lang"); if (b) b.textContent = l === "ar" ? "English" : "العربية";
    try{ localStorage.setItem("swordjob-language", l); }catch(e){}
    document.dispatchEvent(new Event("sjlang"));
  };
  window.SJ = SJ;
  document.addEventListener("DOMContentLoaded", function(){
    SJ.setLang(SJ.lang());
    var b = document.getElementById("lang"); if (b) b.addEventListener("click", function(){ SJ.setLang(SJ.lang()==="ar"?"en":"ar"); });
    var y=document.getElementById("y"); if(y) y.textContent=new Date().getFullYear();
    document.querySelectorAll("img.logo-img").forEach(function(img){ function fb(){ var s=document.createElement("span"); s.className="txt"; s.innerHTML="Sword<b>Job</b>"; img.replaceWith(s); } img.addEventListener("error",fb); if(img.complete && img.naturalWidth===0) fb(); });
  });
})();
