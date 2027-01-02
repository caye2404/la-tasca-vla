(()=>{"use strict";
 const map="https://www.google.com/maps/search/?api=1&query=Av.+Arrayanes+6155%2C+Villa+La+Angostura%2C+Neuqu%C3%A9n%2C+Argentina";
 const words={"es":{"title":"📍 Villa La Angostura","order":"📍 Retiro en Villa La Angostura","contact":"📍 Villa La Angostura","description":"Av. Arrayanes 6155 · Puerto Manzano · Neuquén","bookingConfirm":"Confirmo que mi reserva es en Villa La Angostura.","orderConfirm":"Confirmo que retiraré mi pedido en Villa La Angostura.","contactConfirm":"Confirmo que mi consulta es para Villa La Angostura.","missing":"Confirmá la ubicación para continuar.","map":"Ver ubicación en Google Maps","go":"Continuar por WhatsApp","cancel":"Cancelar","confirmed":"Confirmo que mi consulta es para Villa La Angostura.","generic":"Hola, quisiera consultarles."},"en":{"title":"📍 Villa La Angostura","order":"📍 Pickup in Villa La Angostura","contact":"📍 Villa La Angostura","description":"Av. Arrayanes 6155 · Puerto Manzano · Neuquén","bookingConfirm":"I confirm my booking is in Villa La Angostura.","orderConfirm":"I confirm I will collect my order in Villa La Angostura.","contactConfirm":"I confirm my enquiry is for Villa La Angostura.","missing":"Confirm the location to continue.","map":"View location on Google Maps","go":"Continue to WhatsApp","cancel":"Cancel","confirmed":"I confirm my enquiry is for Villa La Angostura.","generic":"Hello, I'd like to ask a question."},"pt":{"title":"📍 Villa La Angostura","order":"📍 Retirada em Villa La Angostura","contact":"📍 Villa La Angostura","description":"Av. Arrayanes 6155 · Puerto Manzano · Neuquén","bookingConfirm":"Confirmo que minha reserva é em Villa La Angostura.","orderConfirm":"Confirmo que retirarei meu pedido em Villa La Angostura.","contactConfirm":"Confirmo que minha consulta é para Villa La Angostura.","missing":"Confirme a localização para continuar.","map":"Ver localização no Google Maps","go":"Continuar pelo WhatsApp","cancel":"Cancelar","confirmed":"Confirmo que minha consulta é para Villa La Angostura.","generic":"Olá, gostaria de fazer uma consulta."}};
 const lang=()=>{const k=document.documentElement.lang.slice(0,2);return words[k]?k:"es"};
 const w=()=>words[lang()];
 const value=gate=>gate?.querySelector('input[name="location_confirmed"]:checked')?.value||"";
 function check(gate,focus=false){
  if(!gate)return false;
  const current=value(gate),error=gate.querySelector(".locality-error");
  error.textContent=w().missing;
  error.hidden=current==="vla";
  if(current!=="vla"&&focus){gate.scrollIntoView({block:"center",behavior:"smooth"});gate.querySelector("input:checked")?.focus({preventScroll:true});if(!current)gate.querySelector("input")?.focus({preventScroll:true});}
  return current==="vla";
 }
 function setup(gate){
  const error=gate.querySelector(".locality-error");
  gate.addEventListener("change",()=>check(gate));
  gate.addEventListener("invalid",()=>check(gate),true);
  gate.closest("form")?.addEventListener("reset",()=>setTimeout(()=>{error.hidden=true},0));
  window.addEventListener("site:languagechange",()=>{if(!error.hidden)check(gate)});
 }
 document.querySelectorAll(".locality-gate").forEach(setup);
 window.localityGuard={check: id=>check(document.getElementById(id),true),map};
 const dialog=document.createElement("dialog");
 dialog.className="locality-dialog";dialog.setAttribute("data-no-translate","");dialog.setAttribute("aria-labelledby","localityDialogTitle");
 dialog.innerHTML="<h2 id=\"localityDialogTitle\"><span data-locality-lang=\"es\">📍 Villa La Angostura</span><span data-locality-lang=\"en\">📍 Villa La Angostura</span><span data-locality-lang=\"pt\">📍 Villa La Angostura</span></h2><fieldset id=\"locality-dialog-gate\" class=\"locality-gate wide\" data-no-translate>\n <legend><span data-locality-lang=\"es\">📍 Villa La Angostura</span><span data-locality-lang=\"en\">📍 Villa La Angostura</span><span data-locality-lang=\"pt\">📍 Villa La Angostura</span></legend>\n <p><span data-locality-lang=\"es\">Av. Arrayanes 6155 · Puerto Manzano · Neuquén</span><span data-locality-lang=\"en\">Av. Arrayanes 6155 · Puerto Manzano · Neuquén</span><span data-locality-lang=\"pt\">Av. Arrayanes 6155 · Puerto Manzano · Neuquén</span></p>\n <div class=\"locality-options\"><label><input type=\"checkbox\" name=\"location_confirmed\" value=\"vla\"> <span data-locality-lang=\"es\">Confirmo que mi consulta es para Villa La Angostura.</span><span data-locality-lang=\"en\">I confirm my enquiry is for Villa La Angostura.</span><span data-locality-lang=\"pt\">Confirmo que minha consulta é para Villa La Angostura.</span></label></div>\n <p class=\"locality-error\" role=\"alert\" hidden></p>\n <a class=\"locality-map\" href=\"https://www.google.com/maps/search/?api=1&amp;query=Av.+Arrayanes+6155%2C+Villa+La+Angostura%2C+Neuqu%C3%A9n%2C+Argentina\" target=\"_blank\" rel=\"noopener noreferrer\"><span data-locality-lang=\"es\">Ver ubicación en Google Maps</span><span data-locality-lang=\"en\">View location on Google Maps</span><span data-locality-lang=\"pt\">Ver localização no Google Maps</span> ↗</a>\n</fieldset><div class=\"locality-actions\"><button type=\"button\" data-cancel><span data-locality-lang=\"es\">Cancelar</span><span data-locality-lang=\"en\">Cancel</span><span data-locality-lang=\"pt\">Cancelar</span></button><button type=\"button\" data-continue disabled><span data-locality-lang=\"es\">Continuar por WhatsApp</span><span data-locality-lang=\"en\">Continue to WhatsApp</span><span data-locality-lang=\"pt\">Continuar pelo WhatsApp</span></button></div>";
 document.body.append(dialog);
 const gate=dialog.querySelector(".locality-gate"),go=dialog.querySelector("[data-continue]");setup(gate);
 let pending=null;
 gate.addEventListener("change",()=>{go.disabled=value(gate)!=="vla"});
 dialog.querySelector("[data-cancel]").addEventListener("click",()=>dialog.close());
 dialog.addEventListener("close",()=>{pending=null;});
 function linkPayload(url){
  const language=lang(),copy={
   es:{prefix:"Hola, vengo de la página web.",generic:"Hola, vengo de la página web y quisiera consultar por una reserva en Villa La Angostura."},
   en:{prefix:"Hello, I came from the website.",generic:"Hello, I came from the website and would like to ask about a reservation in Villa La Angostura."},
   pt:{prefix:"Olá, vim pelo site.",generic:"Olá, vim pelo site e gostaria de consultar uma reserva em Villa La Angostura."}
  }[language];
  let text=(url.searchParams.get("text")||"").trim();
  // The location is confirmed in the dialog. Keep the WhatsApp message short,
  // and retain any existing date, party size, waiting-list or order details.
  for(const item of Object.values(words)){
   const suffix="\n\n"+item.confirmed+"\nAv. Arrayanes 6155, Puerto Manzano, Villa La Angostura.\n"+map;
   if(text.includes(suffix))text=text.split(suffix)[0].trim();
  }
  if(!text)text=copy.generic;
  else if(!["vengo de la página","vengo de la pagina","vengo de la web","came from the website","found your website","vim pelo site"].some(marker=>text.toLowerCase().includes(marker))){
   const body=text.replace(/^(?:hola|hello|olá|ola)[,!\s]+/i,"").trim();
   text=copy.prefix+(body?" "+body.charAt(0).toUpperCase()+body.slice(1):"");
  }
  url.searchParams.set("text",text);
  return url.href;
 }
 go.addEventListener("click",()=>{
  if(!pending||!check(gate,true))return;
  const {url,target}=pending,href=linkPayload(url);dialog.close();
  const a=document.createElement("a");a.href=href;a.target=target||"_self";a.rel="noopener noreferrer";a.dataset.localityBypass="1";document.body.append(a);a.click();a.remove();
 });
 function intercept(event){
  const a=event.target.closest?.("a[href]");if(!a||a.dataset.localityBypass==="1"||(a.id==="send"&&document.getElementById("order-locality")))return;
  let url;try{url=new URL(a.href,location.href)}catch{return}
  if(url.hostname!=="wa.me"||!["/5492944788994","/5492944555129"].includes(url.pathname))return;
  // A location verified on this booking form also applies to its consultation links.
  const booking=document.getElementById("booking-locality");
  if(value(booking)==="vla"){a.href=linkPayload(url);return;}
  event.preventDefault();event.stopImmediatePropagation();
  pending={url,target:event.ctrlKey||event.metaKey||event.button===1?"_blank":a.target};
  gate.querySelectorAll("input").forEach(input=>input.checked=false);gate.querySelector(".locality-error").hidden=true;go.disabled=true;
  if(typeof dialog.showModal==="function"){if(!dialog.open)dialog.showModal();}
  else {if(window.confirm(w().description+"\n\n"+w().confirmed)){location.assign(linkPayload(url));}}
 }
 document.addEventListener("click",intercept,true);document.addEventListener("auxclick",event=>{if(event.button===1)intercept(event)},true);
})();