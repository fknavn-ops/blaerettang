/* Shared Klaviyo signup logic for all design versions */
const COMPANY_ID="VEgGdj", LIST_ID="VSRt8N", SOURCE="Julemarked";
const $=id=>document.getElementById(id), f=$("f");
const bad=(el,on)=>el&&el.classList.toggle("err",on);
f.addEventListener("submit",async e=>{
  e.preventDefault();
  const email=$("em").value.trim(), okMail=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email), okC=$("ch").checked;
  bad($("ef"),!okMail); bad($("cc"),!okC);
  $("msg").textContent=!okMail?"Tjek lige din e-mailadresse.":!okC?"Sæt kryds for at give dit samtykke.":"";
  if(!okMail||!okC) return;
  const b=$("b"); b.disabled=true; b.classList.add("loading");
  try{
    if(new URLSearchParams(location.search).has("demo")) await new Promise(r=>setTimeout(r,800));
    else{
      const r=await fetch(`https://a.klaviyo.com/client/subscriptions/?company_id=${COMPANY_ID}`,{
        method:"POST",headers:{"Content-Type":"application/json",revision:"2024-10-15"},
        body:JSON.stringify({data:{type:"subscription",attributes:{custom_source:"Julemarked QR-kode",
          profile:{data:{type:"profile",attributes:{email,first_name:$("fn").value.trim()||undefined,properties:{source:SOURCE}}}}},
          relationships:{list:{data:{type:"list",id:LIST_ID}}}}})});
      if(!r.ok) throw new Error(r.status);
    }
    if(window.onSignupOk) await window.onSignupOk(); else {document.body.classList.add("ok"); window.scrollTo({top:0,behavior:"smooth"});}
  }catch(err){console.error(err);$("msg").textContent="Hov, noget gik galt. Prøv igen om lidt.";b.disabled=false;b.classList.remove("loading");}
});
