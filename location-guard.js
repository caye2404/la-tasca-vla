(()=>{"use strict";
 const map="https://www.google.com/maps/search/?api=1&query=Av.+Arrayanes+6155%2C+Villa+La+Angostura%2C+Neuqu%C3%A9n%2C+Argentina";
 const words={"es":{"title":"¿En qué localidad querés reservar?","order":"¿En qué localidad vas a retirar tu pedido?","contact":"¿En qué localidad querés contactarnos?","description":"La Tasca & Santori están en Av. Arrayanes 6155, Puerto Manzano, Villa La Angostura. Este sitio no corresponde al restaurante de San Martín de los Andes.","missing":"Elegí una localidad para continuar.","wrong":"¡Ojo! Este sitio es de Villa La Angostura. No podemos gestionar reservas ni pedidos para San Martín de los Andes.","map":"Ver ubicación en Google Maps","go":"Continuar por WhatsApp","cancel":"Cancelar","confirmed":"Confirmo que mi consulta es para Villa La Angostura.","generic":"Hola, quisiera consultarles."},"en":{"title":"In which town would you like to book?","order":"In which town will you collect your order?","contact":"Which town are you contacting us about?","description":"La Tasca & Santori are at Av. Arrayanes 6155, Puerto Manzano, Villa La Angostura. This website is not for the restaurant in San Martín de los Andes.","missing":"Choose a town to continue.","wrong":"Please note: this website is for Villa La Angostura. We cannot manage bookings or orders for San Martín de los Andes.","map":"View location on Google Maps","go":"Continue to WhatsApp","cancel":"Cancel","confirmed":"I confirm my enquiry is for Villa La Angostura.","generic":"Hello, I'd like to ask a question."},"pt":{"title":"Em qual cidade você quer reservar?","order":"Em qual cidade você vai retirar seu pedido?","contact":"Sobre qual cidade você quer nos consultar?","description":"La Tasca & Santori ficam na Av. Arrayanes 6155, Puerto Manzano, Villa La Angostura. Este site não é do restaurante de San Martín de los Andes.","missing":"Escolha uma cidade para continuar.","wrong":"Atenção! Este site é de Villa La Angostura. Não podemos gerenciar reservas ou pedidos para San Martín de los Andes.","map":"Ver localização no Google Maps","go":"Continuar pelo WhatsApp","cancel":"Cancelar","confirmed":"Confirmo que minha consulta é para Villa La Angostura.","generic":"Olá, gostaria de fazer uma consulta."}};
 const lang=()=>{const k=document.documentElement.lang.slice(0,2);return words[k]?k:"es"};
 const w=()=>words[lang()];
 const value=gate=>gate?.querySelector('input[name="location_confirmed"]:checked')?.value||"";
 function check(gate,focus=false){
  if(!gate)return false;
  const current=value(gate),error=gate.querySelector(".locality-error");
  error.textContent=current==="sma"?w().wrong:w().missing;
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
 dialog.innerHTML="<h2 id=\"localityDialogTitle\"><span data-locality-lang=\"es\">¿En qué localidad querés contactarnos?</span><span data-locality-lang=\"en\">Which town are you contacting us about?</span><span data-locality-lang=\"pt\">Sobre qual cidade você quer nos consultar?</span></h2><fieldset id=\"locality-dialog-gate\" class=\"locality-gate wide\" data-no-translate>\n <legend><span data-locality-lang=\"es\">¿En qué localidad querés contactarnos?</span><span data-locality-lang=\"en\">Which town are you contacting us about?</span><span data-locality-lang=\"pt\">Sobre qual cidade você quer nos consultar?</span></legend>\n <p><span data-locality-lang=\"es\">La Tasca &amp; Santori están en Av. Arrayanes 6155, Puerto Manzano, Villa La Angostura. Este sitio no corresponde al restaurante de San Martín de los Andes.</span><span data-locality-lang=\"en\">La Tasca &amp; Santori are at Av. Arrayanes 6155, Puerto Manzano, Villa La Angostura. This website is not for the restaurant in San Martín de los Andes.</span><span data-locality-lang=\"pt\">La Tasca &amp; Santori ficam na Av. Arrayanes 6155, Puerto Manzano, Villa La Angostura. Este site não é do restaurante de San Martín de los Andes.</span></p>\n <div class=\"locality-options\"><label><input type=\"radio\" name=\"location_confirmed\" value=\"vla\"> <span>Villa La Angostura</span></label><label><input type=\"radio\" name=\"location_confirmed\" value=\"sma\"> <span>San Martín de los Andes</span></label></div>\n <p class=\"locality-error\" role=\"alert\" hidden></p>\n <a class=\"locality-map\" href=\"https://www.google.com/maps/search/?api=1&amp;query=Av.+Arrayanes+6155%2C+Villa+La+Angostura%2C+Neuqu%C3%A9n%2C+Argentina\" target=\"_blank\" rel=\"noopener noreferrer\"><span data-locality-lang=\"es\">Ver ubicación en Google Maps</span><span data-locality-lang=\"en\">View location on Google Maps</span><span data-locality-lang=\"pt\">Ver localização no Google Maps</span> ↗</a>\n</fieldset><div class=\"locality-actions\"><button type=\"button\" data-cancel><span data-locality-lang=\"es\">Cancelar</span><span data-locality-lang=\"en\">Cancel</span><span data-locality-lang=\"pt\">Cancelar</span></button><button type=\"button\" data-continue disabled><span data-locality-lang=\"es\">Continuar por WhatsApp</span><span data-locality-lang=\"en\">Continue to WhatsApp</span><span data-locality-lang=\"pt\">Continuar pelo WhatsApp</span></button></div>";
 document.body.append(dialog);
 const gate=dialog.querySelector(".locality-gate"),go=dialog.querySelector("[data-continue]");setup(gate);
 let pending=null;
 gate.addEventListener("change",()=>{go.disabled=value(gate)!=="vla"});
 dialog.querySelector("[data-cancel]").addEventListener("click",()=>dialog.close());
 dialog.addEventListener("close",()=>{pending=null;});
 function linkPayload(url){
  const suffix=w().confirmed+"\nAv. Arrayanes 6155, Puerto Manzano, Villa La Angostura.\n"+map;
  const text=url.searchParams.get("text")||w().generic;
  if(!text.includes(map))url.searchParams.set("text",text.trimEnd()+"\n\n"+suffix);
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