(function(){
  var SJ = window.SJ || {};
  SJ.wa = function(text){ return "https://wa.me/" + (SJ.whatsapp||"201044811966") + "?text=" + encodeURIComponent(text); };
  SJ.fmt = function(n){ return (Math.round(n*100)/100).toLocaleString("en-US",{maximumFractionDigits:2}); };
  SJ.payHtml = function(amount){
    var h = "";
    if (SJ.instapay || SJ.vfcash){
      h += "<p><b>حوّل " + (amount ? SJ.fmt(amount) + " جنيه" : "المبلغ") + " على:</b></p><ul>";
      if (SJ.instapay) h += "<li>InstaPay: <b dir='ltr'>" + SJ.instapay + "</b></li>";
      if (SJ.vfcash) h += "<li>فودافون كاش: <b dir='ltr'>" + SJ.vfcash + "</b></li>";
      h += "</ul><p class='small muted'>وبعدها ابعت صورة التحويل في نفس محادثة الواتساب.</p>";
    } else {
      h += "<p>هنبعتلك بيانات الدفع (InstaPay أو فودافون كاش) على الواتساب فورًا.</p>";
    }
    return h;
  };
  SJ.orderId = function(prefix){ var d=new Date(); return prefix + "-" + String(d.getFullYear()).slice(2) + ("0"+(d.getMonth()+1)).slice(-2) + ("0"+d.getDate()).slice(-2) + "-" + Math.floor(1000+Math.random()*9000); };
  SJ.store = { get:function(k,d){ try{ var v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } }, set:function(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} } };
  window.SJ = SJ;
  document.addEventListener("DOMContentLoaded", function(){
    var y=document.getElementById("y"); if(y) y.textContent=new Date().getFullYear();
    document.querySelectorAll("img.logo-img").forEach(function(img){ img.addEventListener("error",function(){ var s=document.createElement("span"); s.className="txt"; s.innerHTML="Sword<b>Job</b>"; img.replaceWith(s); }); if(img.complete && img.naturalWidth===0){ img.dispatchEvent(new Event("error")); } });
  });
})();
