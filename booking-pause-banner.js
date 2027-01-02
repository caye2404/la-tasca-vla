// Aviso público: solo muestra el estado anónimo del cierre del día local.
// No consulta ni expone nombres, teléfonos ni datos de reservas.
(()=>{
 "use strict";
 const endpoint="https://jtcltmnulmxvzqmlhgge.supabase.co/rest/v1/rpc/reservation_online_pause_shift_status_v2";
 const key="sb_publishable_oNcWsBjaDpmvN3zMzNtRww_Z9HbpqGN";
 const localDay=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"America/Argentina/Buenos_Aires",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 // La advertencia extraordinaria corresponde únicamente a esta noche.
 const serviceNoticeDay="2026-12-17";
 const clock=new Intl.DateTimeFormat("en-GB",{timeZone:"America/Argentina/Buenos_Aires",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
 const beforeCutoff=()=>clock.format(new Date())<"22:30";
 const highDemand=()=>localDay()===serviceNoticeDay&&beforeCutoff();
 const orderPage=/\/pedidos(?:\.html)?\/?$/.test(location.pathname);
 const banner=document.createElement("aside");
 banner.id="salonCompletoAviso";banner.hidden=true;
 banner.setAttribute("role","status");banner.setAttribute("aria-live","polite");
 banner.className="salon-completo-aviso";
 const title=document.createElement("strong"),message=document.createElement("span"),link=document.createElement("a");
 const thanks=document.createElement("p");thanks.className="salon-completo-thanks";thanks.hidden=true;
 link.textContent="Consultar cancelaciones por WhatsApp";
 link.rel="noopener noreferrer";link.target="_blank";

 const frame=document.createElement("div");frame.className="salon-completo-inner";
 const eyebrow=document.createElement("p");eyebrow.className="salon-completo-eyebrow";
 eyebrow.textContent="LA TASCA ✦ SANTORI  ·  VILLA LA ANGOSTURA";
 const separator=document.createElement("div");separator.className="salon-completo-line";
 separator.setAttribute("aria-hidden","true");
 const actions=document.createElement("div");actions.className="salon-completo-actions";
 const otherLink=document.createElement("a");otherLink.className="salon-completo-action salon-completo-primary";otherLink.hidden=true;
 const datesLink=document.createElement("a");datesLink.className="salon-completo-action salon-completo-primary";
 datesLink.textContent="VER PRÓXIMAS FECHAS";
 link.className="salon-completo-action salon-completo-secondary";
 link.textContent="CONSULTAR CANCELACIONES POR WHATSAPP";
 const dinnerLink=document.createElement("a");dinnerLink.className="salon-completo-action salon-completo-primary";dinnerLink.hidden=true;
 actions.append(otherLink,dinnerLink,link,datesLink);banner.setAttribute("data-no-translate","");
 const foot=document.createElement("p");foot.className="salon-completo-foot";
 foot.textContent="Aviso actualizado automáticamente · Válido solo por hoy";
 const delay=document.createElement("p");delay.className="salon-completo-delay";delay.hidden=true;
 const punctuality=document.createElement("p");punctuality.className="salon-completo-punctuality";
 const dinnerNotice=document.createElement("div");dinnerNotice.className="salon-dinner-notice";dinnerNotice.hidden=true;
 const dinnerNoticeTitle=document.createElement("strong"),dinnerNoticeText=document.createElement("p"),dinnerNoticeDates=document.createElement("a");
 dinnerNoticeDates.className="salon-completo-action";dinnerNotice.append(dinnerNoticeTitle,dinnerNoticeText,dinnerNoticeDates);
 frame.append(eyebrow,separator,title,thanks,message,delay,actions,dinnerNotice,foot,punctuality);banner.append(frame);
 const style=document.createElement("style");
 style.textContent=`
 .salon-completo-aviso[hidden],.salon-completo-aviso [hidden]{display:none!important}
 .deck-fully-booked-today #deck-opening-today,.deck-fully-booked-today .summer-deck__cta{display:none!important}
 .salon-completo-aviso{position:relative;z-index:2;display:block;width:min(1120px,calc(100% - 32px));box-sizing:border-box;margin:20px auto 24px;padding:clamp(20px,3vw,34px) clamp(16px,4vw,56px);color:#fff3de;background:radial-gradient(ellipse at 50% -45%,#901414 0%,#270b0b 22%,#0c0a0a 52%,#080808 76%);border:1px solid #c6a674;border-radius:10px;box-shadow:0 8px 28px #0003;font-family:Montserrat,Arial,sans-serif}
 .salon-completo-inner{box-sizing:border-box;max-width:850px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:9px;text-align:center}
 .salon-completo-eyebrow{margin:0!important;color:#f4d39e!important;font-size:11px!important;font-weight:750!important;letter-spacing:.13em;line-height:1.4}
 .salon-completo-inner>strong{display:block;color:#fff3de!important;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600!important;font-size:clamp(29px,4vw,46px)!important;line-height:1.1!important;letter-spacing:0;margin:0!important}
 .salon-completo-inner>span{display:block;max-width:700px;color:#f4e4d1!important;font-size:clamp(14px,1.3vw,17px)!important;font-weight:500;line-height:1.55;margin:0!important}
 .salon-completo-thanks{margin:0!important;color:#f0cb88!important;font-size:clamp(16px,2vw,21px)!important;line-height:1.3;font-weight:800!important;letter-spacing:.02em}
 /* One high-visibility CTA: transform/opacity only, without animating layout or shadows. */
 #salonCompletoAviso .salon-completo-actions .salon-completo-secondary[data-waitlist="true"]{animation:waitingListHeartbeatV19 1.65s ease-in-out infinite!important;will-change:transform;max-width:calc(100% - 12px)}
 #salonCompletoAviso .salon-completo-actions .salon-completo-secondary[data-waitlist="true"]::after{inset:-5px;border:2px solid #a7ffbe;border-radius:12px;animation:waitingListRingV19 1.65s ease-out infinite!important;pointer-events:none}
 @keyframes waitingListHeartbeatV19{0%,100%{transform:scale(1)}19%{transform:scale(1.045)}33%{transform:scale(1.015)}49%{transform:scale(1.045)}67%{transform:scale(1)}}
 @keyframes waitingListRingV19{0%{opacity:1;transform:scale(1)}65%,100%{opacity:0;transform:scale(1.085,1.22)}}
 @media(prefers-reduced-motion:reduce){#salonCompletoAviso .salon-completo-actions .salon-completo-secondary[data-waitlist="true"],#salonCompletoAviso .salon-completo-actions .salon-completo-secondary[data-waitlist="true"]::after{animation:none!important;transform:none!important;will-change:auto}}
 .salon-completo-line,.salon-completo-delay{display:none!important}
 .salon-completo-foot{display:block;margin:4px 0 0!important;color:#f2d6a5!important;font-size:clamp(12px,1.2vw,14px)!important;font-weight:650!important;line-height:1.5;max-width:650px}
 .salon-dinner-notice{box-sizing:border-box;width:100%;max-width:620px;background:linear-gradient(120deg,#4b1412,#210b0b);border:1px solid #d88a70;border-left:4px solid #f19478;border-radius:7px;margin-top:9px;padding:15px 12px;text-align:center;color:#fff1e0}
 .salon-dinner-notice>strong{display:block;font-family:Montserrat,Arial,sans-serif;font-size:clamp(17px,3vw,23px)!important;font-weight:800!important;color:#ffdfd2!important;line-height:1.3}
 .salon-dinner-notice>p{margin:5px 0 0!important;color:#f9e1d1!important;font-size:14px!important;line-height:1.4}
 .salon-dinner-notice>a{min-height:36px;margin-top:3px}
 .salon-completo-actions{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px 20px;width:100%;max-width:620px;margin-top:9px}
 .salon-completo-action{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;text-align:center;font-family:Montserrat,Arial,sans-serif;font-weight:700!important;font-size:13px!important;line-height:1.35;min-height:38px;color:#ffe7bd!important;text-decoration:underline!important;text-underline-offset:3px}
 .salon-completo-actions .salon-completo-secondary{width:100%;max-width:450px;min-height:58px;padding:13px 20px;gap:11px;border:2px solid #ffe0a0;border-radius:6px;background:#edcf98;color:#183025!important;text-decoration:none!important;font-size:clamp(14px,2vw,17px)!important;box-shadow:0 0 0 0 #e8c48700;animation:none!important}
 .salon-completo-secondary::before{content:"";width:11px;height:11px;border-radius:50%;flex:none;background:#315e45;box-shadow:0 0 0 2px #315e4530}
 .salon-completo-actions .salon-completo-secondary:hover,.salon-completo-actions .salon-completo-secondary:focus-visible{background:#ffe6b5;border-color:#fff1d2}
 @keyframes salon-cancelacion-pulso{0%,100%{box-shadow:0 0 0 0 #efce8990,0 0 8px #efce8920;transform:scale(1)}50%{box-shadow:0 0 0 7px #efce8938,0 0 27px #efce8980;transform:scale(1.025)}}
 @media(prefers-reduced-motion:reduce){.salon-completo-actions .salon-completo-secondary{animation:none}}
 .salon-completo-punctuality{color:#f5d8a8!important;font-size:12px!important;line-height:1.5;margin:6px 0 0!important;max-width:660px}
 .salon-completo-aviso[data-open-venue=true] .salon-completo-actions .salon-completo-primary:first-child{width:100%;max-width:450px;min-height:58px;padding:13px 18px;background:#f0d29d;color:#211006!important;border:1px solid #ffe4ad;border-radius:7px;text-decoration:none!important;font-size:clamp(15px,2vw,18px)!important;order:-2}
 .salon-completo-aviso[data-open-venue=true] .salon-completo-actions .salon-completo-secondary{width:auto;min-height:42px;padding:8px 12px;font-size:13px!important;order:0}
 .salon-completo-action:focus-visible{outline:2px solid #fff3de;outline-offset:4px}
 @media(max-width:700px){.salon-completo-aviso{width:calc(100% - 24px);margin:15px auto 18px;padding:19px 14px}.salon-completo-inner{gap:9px}.salon-completo-inner>strong{font-size:clamp(27px,7vw,36px)!important}.salon-completo-actions{gap:6px 14px;margin-top:6px}.salon-completo-actions .salon-completo-secondary{min-height:56px;padding:12px 9px;font-size:14px!important}.salon-completo-inner>span{font-size:14px!important}}
 `;
 document.head.append(style);
 const homeAnchor=document.querySelector(".premium-dish-carousel");
 const bookingAnchor=document.querySelector("#formHeading");
 if(homeAnchor)homeAnchor.before(banner);
 else if(bookingAnchor)bookingAnchor.before(banner);
 else document.body.prepend(banner);
 let state={date:localDay(),pausedVenues:[],pausedByShift:{lunch:[],dinner:[]},deckPausedByShift:{lunch:false,dinner:false},loaded:false};
 // Invitación puntual, sin modificar la disponibilidad online ni confirmar mesas.
 const deckWeather=document.createElement("aside");deckWeather.id="deckWeatherNotice";deckWeather.hidden=true;
 deckWeather.className="salon-completo-aviso";deckWeather.setAttribute("data-no-translate","");deckWeather.setAttribute("aria-label","Deck y pronóstico del tiempo");
 const weatherTitle=document.createElement("h2"),weatherIndoor=document.createElement("p"),weatherIntro=document.createElement("p"),weatherGrid=document.createElement("div"),weatherMeta=document.createElement("p"),weatherLive=document.createElement("a"),weatherCTA=document.createElement("a"),weatherFoot=document.createElement("p");
 weatherIndoor.className="deck-weather-indoor";weatherIndoor.hidden=true;weatherGrid.className="deck-weather-grid";weatherMeta.className="deck-weather-meta";weatherLive.className="deck-weather-live";weatherCTA.className="deck-weather-cta";weatherFoot.className="deck-weather-foot";
 weatherLive.href="https://www.accuweather.com/es/ar/villa-la-angostura/1227987/hourly-weather-forecast/1227987";weatherLive.target="_blank";weatherLive.rel="noopener noreferrer";
 weatherCTA.target="_blank";weatherCTA.rel="noopener noreferrer";weatherMeta.append(weatherLive);
 deckWeather.append(weatherTitle,weatherIndoor,weatherIntro,weatherGrid,weatherMeta,weatherCTA,weatherFoot);
 if(homeAnchor)banner.after(deckWeather);
 const deckWeatherStyle=document.createElement("style");
 deckWeatherStyle.textContent=`
 #deckWeatherNotice{max-width:1120px;background:radial-gradient(ellipse at 50% 0%,#203f32 0%,#15271e 35%,#0b1010 85%);border-color:#89b89c;text-align:center;color:#f1f8ec}
 #deckWeatherNotice h2{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:clamp(28px,4vw,41px);color:#f1dfb7;margin:0 0 8px;line-height:1.15}
 #deckWeatherNotice .deck-weather-indoor{box-sizing:border-box;display:block;max-width:650px;margin:10px auto 9px;padding:9px 12px;border-radius:6px;background:#462019;border:1px solid #b76f59;color:#ffdfcf;font-weight:700;font-size:clamp(13px,1.5vw,16px)}
 #deckWeatherNotice .deck-weather-indoor[hidden]{display:none!important}
 #deckWeatherNotice>p{margin:6px auto 12px;font-size:clamp(13px,1.5vw,16px);max-width:650px;color:#ecf1e6;line-height:1.5}
 .deck-weather-grid{max-width:660px;margin:14px auto 9px;display:grid;grid-template-columns:repeat(auto-fit,minmax(66px,1fr));gap:8px}
 .deck-weather-cell{display:flex;min-width:0;flex-direction:column;gap:4px;align-items:center;justify-content:center;background:#ffffff0b;border:1px solid #86aa8e55;border-radius:7px;padding:11px 4px}
 .deck-weather-cell>span{font-size:clamp(11px,1.5vw,13px);color:#cde2d2}
 .deck-weather-cell>strong{font-size:clamp(19px,3vw,29px);color:#ffe3a0;font-variant-numeric:tabular-nums}
 #deckWeatherNotice .deck-weather-meta{font-size:12px;margin:5px auto 15px;color:#bcd1c3}
 .deck-weather-live{color:#f6d99e!important;text-decoration:underline!important;text-underline-offset:3px}
 .deck-weather-cta{display:inline-flex;box-sizing:border-box;align-items:center;justify-content:center;min-height:52px;max-width:100%;padding:12px 24px;color:#17241b!important;background:#e6d0a0;border-radius:7px;border:1px solid #ffe6ad;font-weight:800;text-decoration:none!important}
 .deck-weather-cta:hover,.deck-weather-cta:focus-visible{background:#fff0c4;color:#17241b!important}
 #deckWeatherNotice .deck-weather-foot{font-size:12px;color:#cfdbce;margin:10px auto 0}
 @media(max-width:480px){.deck-weather-grid{gap:5px}.deck-weather-cell{padding:9px 2px}.deck-weather-cta{width:100%;padding:12px 8px}}
 `;if(homeAnchor)document.head.append(deckWeatherStyle);
 let weatherRenderKey="";
 function renderDeckWeather(day,now,lang){
  // La disponibilidad del Deck es independiente del widget meteorológico permanente.
  const show=Boolean(homeAnchor&&day==="2027-01-01"&&now<"23:00"&&state.loaded&&state.date===day&&!state.deckPausedByShift.dinner&&!publicStatusFailed&&publicStatusAt>0&&Date.now()-publicStatusAt<=90000);
  deckWeather.hidden=!show;if(!show)return;
  const t={
   es:{title:"¡Tenemos lugar esta noche en el Deck!",indoor:"Cena de hoy · Salones interiores de La Tasca y Santori completos. ¡Gracias por elegirnos!",intro:"Disfrutá una cena al aire libre en La Tasca. Disponibilidad sujeta al clima y confirmación del equipo.",live:"Ver clima actualizado",cta:"Consultar Deck por WhatsApp",foot:"La consulta no confirma una reserva. El Deck depende de las condiciones climáticas.",prefill:"Hola, vengo de la página. Quería consultar disponibilidad para cenar hoy en el Deck de La Tasca. ¡Gracias!"},
   en:{title:"We have outdoor deck seating tonight!",indoor:"Tonight · La Tasca and Santori indoor dining rooms are fully booked. Thank you for choosing us!",intro:"Enjoy dinner outdoors at La Tasca. Seating is subject to weather and team confirmation.",live:"Check updated weather",cta:"Ask about the deck on WhatsApp",foot:"An enquiry does not confirm a booking. The deck depends on weather conditions.",prefill:"Hello, I am visiting your website and would like to check availability for dinner on La Tasca’s deck tonight. Thank you!"},
   pt:{title:"Temos lugares esta noite no Deck!",indoor:"Jantar de hoje · Salões internos do La Tasca e Santori lotados. Obrigado por nos escolher!",intro:"Desfrute de um jantar ao ar livre no La Tasca. Disponibilidade sujeita ao clima e confirmação da equipe.",live:"Ver clima atualizado",cta:"Consultar Deck pelo WhatsApp",foot:"A consulta não confirma uma reserva. O Deck depende das condições climáticas.",prefill:"Olá, vim pelo site e gostaria de consultar a disponibilidade para jantar hoje no deck do La Tasca. Obrigado!"}
  }[lang];
  weatherIndoor.hidden=state.pausedByShift.dinner.length!==2;weatherIndoor.textContent=t.indoor;
  const key=lang;
  if(weatherRenderKey===key)return;weatherRenderKey=key;
  weatherTitle.textContent=t.title;weatherIntro.textContent=t.intro;weatherCTA.textContent=t.cta;weatherCTA.href="https://wa.me/5492944788994?text="+encodeURIComponent(t.prefill);weatherFoot.textContent=t.foot;
  weatherGrid.hidden=true;weatherMeta.hidden=true;weatherGrid.style.display="none";weatherMeta.style.display="none";

 }

 // Última consulta exitosa del estado público; nunca la hora de visita.
 let publicStatusAt=0,publicStatusFailed=false;
 const freshness=document.createElement("div");
 freshness.id="public-update-stamp";
 freshness.setAttribute("data-no-translate","");
 freshness.setAttribute("translate","no");
 freshness.hidden=orderPage||(!homeAnchor&&!bookingAnchor);
 if(homeAnchor){
  const header=document.querySelector(".premium-header");
  if(header)header.after(freshness);else banner.before(freshness);
 }else if(bookingAnchor){bookingAnchor.after(freshness);}
 const freshnessStyle=document.createElement("style");
 freshnessStyle.textContent=`
 #public-update-stamp[hidden],#public-update-stamp time[hidden]{display:none!important}
 #public-update-stamp{box-sizing:border-box;width:100%;display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;padding:8px 12px;background:linear-gradient(100deg,#0b0b0b,#26100f);border-bottom:1px solid #544332;color:#d7c4a0;font:600 12px/1.5 Montserrat,Arial,sans-serif;text-align:center}
 #public-update-stamp .public-stamp-group{display:inline-flex;align-items:center;justify-content:center;gap:5px;flex-wrap:wrap;min-width:0}
 #public-update-stamp .public-stamp-group[hidden]{display:none!important}
 #public-update-stamp .public-stamp-group::before{content:"";flex:0 0 7px;width:7px;height:7px;border-radius:50%;background:#c4a477}
 #public-update-stamp .public-stamp-booking{border-left:1px solid #544332;padding-left:11px;margin-left:4px}
 #public-update-stamp[data-fresh="true"] .public-stamp-booking::before{background:#70d6a1}
 @media(max-width:700px){#public-update-stamp{flex-direction:column;gap:3px}#public-update-stamp .public-stamp-booking{border-left:0;padding-left:0;margin-left:0}}
 #public-update-stamp time{font-variant-numeric:tabular-nums;color:#f9e1b5}
 .panel #public-update-stamp{margin:8px 0 10px;border:1px solid #544332;border-radius:7px}
 @media(max-width:480px){#public-update-stamp{font-size:11px;gap:5px;padding:7px 10px}}
 `;
 document.head.append(freshnessStyle);
 // Saludo de inicio de año: no reactiva los menús ni la campaña festiva.
 const newYearGreeting=document.createElement("section");
 newYearGreeting.id="newYearGreeting2027";newYearGreeting.hidden=true;
 if(homeAnchor){
  const greetingStyle=document.createElement("style");
  greetingStyle.textContent=`
   #newYearGreeting2027[hidden]{display:none!important}
   #newYearGreeting2027{position:relative;isolation:isolate;overflow:hidden;box-sizing:border-box;width:min(1320px,calc(100% - 32px));margin:14px auto 8px;padding:clamp(16px,3vw,29px) 18px;text-align:center;background:radial-gradient(ellipse at 50% 0%,#7a211a 0%,#270c0b 56%,#090707 100%);color:#ffebc5;border:1px solid #be975b;border-radius:9px}
   #newYearGreeting2027 strong{position:relative;z-index:1;display:block;font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(34px,6vw,62px);font-weight:600;line-height:1.06;color:#f9dfaa;text-shadow:0 0 22px #ffc77266}
   #newYearGreeting2027 span.greeting-copy{position:relative;z-index:1;display:block;font-size:clamp(12px,1.5vw,16px);line-height:1.5;margin-top:6px;color:#fff0d7}
   #newYearGreeting2027 .greeting-spark{position:absolute;pointer-events:none;color:#ffde8d;font-size:clamp(12px,3vw,25px);line-height:1;text-shadow:0 0 12px #ffc467;animation:greetingSpark2027 2.8s ease-in-out infinite;animation-delay:var(--delay);opacity:.5}
   @keyframes greetingSpark2027{0%,100%{opacity:.25;transform:scale(.72) rotate(-12deg)}50%{opacity:1;transform:scale(1.2) rotate(12deg)}}
   @media(prefers-reduced-motion:reduce){#newYearGreeting2027 .greeting-spark{animation:none;opacity:.75}}
   @media(max-width:700px){#newYearGreeting2027{width:calc(100% - 24px);padding:16px 14px;margin:10px auto 8px}}
   #salonCompletoAviso[data-lunch-promo=true] .salon-completo-thanks{color:#addfc1!important}
   #salonCompletoAviso[data-lunch-promo=true] .salon-completo-actions .salon-completo-primary:first-child{background:#efcf95!important;color:#211006!important}
  `;
  document.head.append(greetingStyle);
  const greetingTitle=document.createElement("strong"),greetingText=document.createElement("span");greetingText.className="greeting-copy";
  newYearGreeting.append(greetingTitle,greetingText);
  for(const [x,y,d] of [[5,17,0],[13,73,.6],[24,28,1.2],[77,24,.35],[88,66,1.3],[95,18,.9]]){
   const star=document.createElement("i");star.className="greeting-spark";star.setAttribute("aria-hidden","true");star.textContent="✦";star.style.cssText="left:"+x+"%;top:"+y+"%;--delay:"+d+"s";newYearGreeting.append(star);
  }
  freshness.after(newYearGreeting);
 }
 function renderNewYearGreeting(day,lang){
  if(!homeAnchor)return;
  newYearGreeting.hidden=day!=="2027-01-01";
  const c={es:["¡Feliz 2027!","Gracias por elegirnos. Que sea un año de grandes encuentros."],en:["Happy 2027!","Thank you for choosing us. Here’s to a year of wonderful moments together."],pt:["Feliz 2027!","Obrigado por nos escolher. Que seja um ano de grandes encontros."]}[lang];
  newYearGreeting.querySelector("strong").textContent=c[0];newYearGreeting.querySelector(".greeting-copy").textContent=c[1];
 }
 const updateStampText=document.createElement("span"),updateStampTime=document.createElement("time");
 const pageStamp=document.createElement("div"),pageStampText=document.createElement("span"),pageStampTime=document.createElement("time");
 pageStamp.className="public-stamp-group public-stamp-page";
 pageStamp.append(pageStampText,pageStampTime);
 const bookingStamp=document.createElement("div");
 bookingStamp.className="public-stamp-group public-stamp-booking";
 bookingStamp.append(updateStampText,updateStampTime);
 freshness.append(pageStamp,bookingStamp);
 const updateDateFormat=new Intl.DateTimeFormat("en-GB",{timeZone:"America/Argentina/Buenos_Aires",day:"2-digit",month:"2-digit",year:"numeric"});
 const updateStampCopy={
  es:{site:"Página actualizada",siteMissing:"Fecha de actualización de la página no disponible",live:"Reservas actualizadas",pending:"Consultando estado de reservas…",stale:"No se pudo actualizar el estado de reservas",time:"hs · Argentina"},
  en:{site:"Website updated",siteMissing:"Website update date unavailable",live:"Booking status updated",pending:"Checking booking status…",stale:"Unable to refresh booking status",time:"· Argentina time"},
  pt:{site:"Site atualizado",siteMissing:"Data de atualização do site indisponível",live:"Reservas atualizadas",pending:"Consultando o status das reservas…",stale:"Não foi possível atualizar o status das reservas",time:"· Horário da Argentina"}
 };
 function renderUpdateStamp(day,lang){
  if(freshness.hidden)return;
  const c=updateStampCopy[lang];
  const siteDate=new Date(window.LA_TASCA_SITE_UPDATED_AT||NaN);
  const siteValid=Number.isFinite(siteDate.getTime());
  pageStampText.textContent=siteValid?c.site:c.siteMissing;
  pageStampTime.hidden=!siteValid;
  if(siteValid){
   pageStampTime.textContent="· "+updateDateFormat.format(siteDate)+" · "+clock.format(siteDate)+" "+c.time;
   pageStampTime.dateTime=siteDate.toISOString();
  }
  const fresh=state.loaded&&publicStatusAt>0&&state.date===day&&Date.now()-publicStatusAt<=90000;
  const message=fresh?c.live:(publicStatusFailed||publicStatusAt)?c.stale:c.pending;
  if(updateStampText.textContent!==message)updateStampText.textContent=message;
  freshness.dataset.fresh=String(fresh);
  updateStampTime.hidden=!fresh;
  if(fresh){
   const t=new Date(publicStatusAt),label="· "+updateDateFormat.format(t)+" · "+clock.format(t)+" "+c.time;
   if(updateStampTime.textContent!==label)updateStampTime.textContent=label;
   updateStampTime.dateTime=t.toISOString();
  }
 }

 const copy={
  es:{lunch:"Almuerzo",dinner:"Cena",eyebrow:"HOY · DISPONIBILIDAD DE MESAS",title:"Disponibilidad limitada",both:s=>"Salones llenos · "+s,one:(s,v)=>v+" · Salón lleno · "+s,thanks:"¡Gracias por elegirnos!",status:(s,v)=>(v.length===2?"La Tasca y Santori: salones llenos":v[0]+": salón lleno")+" para "+(s==="Cena"?"la cena":"el almuerzo"),book:(s,v)=>"Reservar "+s.toLowerCase()+(v?" en "+v:""),dates:"Ver otras fechas",cancel:"Anotarme en lista de espera · WhatsApp",hint:"¿Todavía querés visitarnos? Pueden liberarse mesas de 2 a 4 personas durante el servicio. Anotate en nuestra lista de espera y te avisaremos si hay lugar.",foot:"Grupos de más de 4 personas: consultá por WhatsApp para confirmar disponibilidad antes de venir.",open:(s,v)=>"También podés consultar disponibilidad para "+(s==="Cena"?"la cena":"el almuerzo")+(v?" en "+v:"")+".",noOther:"",prefill:s=>"Hola, quisiera anotarme en la lista de espera para hoy ("+s+"). Somos ___ personas. ¿Me avisan si se libera una mesa? ¡Gracias!"},
  en:{lunch:"Lunch",dinner:"Dinner",eyebrow:"TODAY · TABLE AVAILABILITY",title:"Limited availability",both:s=>"Fully booked · "+s,one:(s,v)=>v+" · Fully booked · "+s,thanks:"Thank you for choosing us!",status:(s,v)=>(v.length===2?"La Tasca and Santori":v[0])+": fully booked for "+s.toLowerCase(),book:(s,v)=>"Book "+s.toLowerCase()+(v?" at "+v:""),dates:"Other dates",cancel:"Join the waiting list · WhatsApp",hint:"Still want to join us? Tables for 2–4 guests may become available during service. Join our waiting list and we’ll let you know if there is room.",foot:"Groups of more than 4 guests: contact us on WhatsApp to confirm availability before arriving.",open:(s,v)=>"You can also check availability for "+s.toLowerCase()+(v?" at "+v:"")+".",noOther:"",prefill:s=>"Hello, I would like to join the waiting list for "+s+" today. We are ___ guests. Please let me know if a table becomes available. Thank you!"},
  pt:{lunch:"Almoço",dinner:"Jantar",eyebrow:"HOJE · DISPONIBILIDADE DE MESAS",title:"Disponibilidade limitada",both:s=>"Salões lotados · "+s,one:(s,v)=>v+" · Salão lotado · "+s,thanks:"Obrigado por nos escolher!",status:(s,v)=>(v.length===2?"La Tasca e Santori: salões lotados":v[0]+": salão lotado")+" para o "+s.toLowerCase(),book:(s,v)=>"Reservar "+s.toLowerCase()+(v?" no "+v:""),dates:"Outras datas",cancel:"Entrar na lista de espera · WhatsApp",hint:"Ainda quer nos visitar? Mesas para 2 a 4 pessoas podem ficar disponíveis durante o serviço. Entre na lista de espera e avisaremos se houver lugar.",foot:"Grupos de mais de 4 pessoas: consulte pelo WhatsApp para confirmar a disponibilidade antes de chegar.",open:(s,v)=>"Você também pode consultar a disponibilidade para o "+s.toLowerCase()+(v?" no "+v:"")+".",noOther:"",prefill:s=>"Olá, gostaria de entrar na lista de espera para hoje ("+s+"). Somos ___ pessoas. Avisem-me se surgir uma mesa. Obrigado!"}
 };
 let demandSnapshot={date:"",rows:[],at:0};
 const demandPanel=document.createElement("aside");demandPanel.id="publicDemandNotice";demandPanel.hidden=true;demandPanel.className="salon-completo-aviso";demandPanel.setAttribute("aria-label","Disponibilidad actual de salones");demandPanel.setAttribute("data-no-translate","");
 banner.before(demandPanel);
 // On the homepage only, keep today's status above the future-date notice.
 const janNotice=document.getElementById("jan1-closure");
 if(homeAnchor&&janNotice)janNotice.before(demandPanel);
 const demandStyle=document.createElement("style");demandStyle.textContent=`
 #publicDemandNotice{padding:18px clamp(12px,3vw,30px);background:linear-gradient(120deg,#0a0a0a,#20100a);border:1px solid #b78a49}
 #publicDemandNotice h2{font-family:Georgia,serif;font-weight:600;color:#f5dfbc;font-size:clamp(21px,3vw,29px);margin:0 0 11px;text-align:center}
 .public-demand-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 .public-demand-card{display:flex;flex-direction:column;gap:6px;align-items:center;justify-content:center;text-align:center;padding:15px 9px;background:#102017;border:1px solid #4b936d;border-radius:8px;color:#d1f4df}
 .public-demand-card[data-demand=high]{background:#35140e;border:2px solid #e9a05b;color:#ffdc97}.public-demand-card[data-demand=high] p{font-weight:800;font-size:clamp(17px,2.1vw,22px)}
 .public-demand-card strong{font-size:clamp(15px,2vw,21px);line-height:1.2}
 .public-demand-card p{margin:0;color:inherit;font-size:13px;line-height:1.4}
 .public-demand-card a{display:inline-block;margin-top:5px;padding:9px 12px;min-height:40px;border:1px solid #d9b879;border-radius:6px;background:#e9cf9d;color:#211405!important;font-weight:800;font-size:13px;text-decoration:none}
 .public-demand-card[data-demand=high] a{background:#3e2c16;color:#ffdfab!important}
 #publicDemandNotice .today-reserve-link{box-sizing:border-box;display:flex;align-items:center;justify-content:center;min-height:48px;padding:10px 6px;background:#e8ca91;color:#211008!important;border:1px solid #ffe1a8;border-radius:6px;font-weight:800;font-size:clamp(13px,1.8vw,17px);text-align:center;text-decoration:none}
 #publicDemandNotice .public-demand-note+.public-demand-grid{margin-top:12px}
 #publicDemandNotice .public-demand-note{margin:9px 0 0;text-align:center;color:#d2c1a7;font-size:12px}
 @media(max-width:480px){.public-demand-card{padding:12px 6px}.public-demand-card a{font-size:12px;padding:8px 6px}}
 `;document.head.append(demandStyle);
 function renderDemand(day,now,lang,w){
  demandPanel.hidden=true;demandPanel.replaceChildren();
  if(orderPage||!state.loaded||state.date!==day||demandSnapshot.date!==day||Date.now()-demandSnapshot.at>90000)return;
  const shift=now<"15:30"?"lunch":now<"23:00"?"dinner":null;
  if(!shift||state.pausedByShift[shift]?.length)return;
  const rows=demandSnapshot.rows.filter(r=>r.shift===shift);
  const todayPromo=Boolean(homeAnchor&&day==="2026-12-30"&&!state.pausedByShift.lunch.length&&!state.pausedByShift.dinner.length&&publicStatusAt>0&&Date.now()-publicStatusAt<=90000);
  if(rows.length!==2||(!todayPromo&&!rows.some(r=>r.demand==="high")))return;
  if(todayPromo){
   const t={
    es:{heading:"Hoy, 30 de diciembre · ¡Hay lugar!",intro:shift==="lunch"?"Almuerzo y cena: consultá horarios disponibles. Alta demanda por la noche; reservá con anticipación.":"Cena: alta demanda, todavía podés consultar disponibilidad y reservar.",cta:"Reservar"},
    en:{heading:"Today, December 30 · Tables available!",intro:shift==="lunch"?"Lunch and dinner: check available times. High dinner demand; book ahead.":"Dinner: high demand, check availability and book.",cta:"Book"},
    pt:{heading:"Hoje, 30 de dezembro · Há vagas!",intro:shift==="lunch"?"Almoço e jantar: consulte os horários disponíveis. Alta procura à noite; reserve com antecedência.":"Jantar: alta procura, consulte a disponibilidade e reserve.",cta:"Reservar"}
   }[lang];
   const heading=document.createElement("h2");heading.textContent=t.heading;
   const intro=document.createElement("p");intro.className="public-demand-note";intro.textContent=t.intro;
   const grid=document.createElement("div");grid.className="public-demand-grid";
   for(const venue of ["La Tasca","Santori"]){
    const cta=document.createElement("a");cta.className="today-reserve-link";cta.textContent=t.cta+" "+venue;cta.href="reservas.html?fecha="+day+"&restaurante="+encodeURIComponent(venue)+"#requestForm";grid.append(cta);
   }
   demandPanel.append(heading,intro,grid);demandPanel.hidden=false;return;
  }
  const labels={es:{heading:"Hoy · "+w[shift],high:"¡Pocos lugares!",normal:"Reservas online disponibles",cta:"Consultar y reservar",note:"Alta demanda. Consultá disponibilidad y reservá con anticipación; los lugares dependen del horario y la cantidad de personas."},en:{heading:"Today · "+w[shift],high:"Limited availability!",normal:"Online bookings available",cta:"Check & book",note:"Availability depends on time and party size."},pt:{heading:"Hoje · "+w[shift],high:"Poucas vagas!",normal:"Reservas online disponíveis",cta:"Consultar e reservar",note:"Disponibilidade conforme horário e número de pessoas."}}[lang];
  const heading=document.createElement("h2");heading.textContent=labels.heading;
  const grid=document.createElement("div");grid.className="public-demand-grid";
  for(const r of [...rows].sort((a,b)=>Number(b.demand==="high")-Number(a.demand==="high"))){
   const card=document.createElement("div");card.className="public-demand-card";card.dataset.demand=r.demand;
   const name=document.createElement("strong");name.textContent=r.venue;
   const detail=document.createElement("p");detail.textContent=r.demand==="high"?labels.high:labels.normal;
   const cta=document.createElement("a");cta.textContent=labels.cta;cta.href="reservas.html?fecha="+day+"&turno="+(shift==="dinner"?"cena":"almuerzo")+"&restaurante="+encodeURIComponent(r.venue)+"#requestForm";
   card.append(name,detail,cta);grid.append(card);
  }
  const note=document.createElement("p");note.className="public-demand-note";note.textContent=labels.note;demandPanel.append(heading,grid,note);demandPanel.hidden=false;
 }
 let demandBusy=false;
 async function refreshDemand(){
  if(orderPage||demandBusy)return;demandBusy=true;const requestedDay=localDay();
  try{
   const response=await fetch(endpoint.replace("reservation_online_pause_shift_status_v2","reservation_public_demand_today"),{method:"POST",headers:{"apikey":key,"authorization":"Bearer "+key,"content-type":"application/json"},body:"{}",cache:"no-store"});
   if(!response.ok)throw Error("demand unavailable");
   const rows=await response.json();if(!Array.isArray(rows)||requestedDay!==localDay())throw Error("invalid demand");
   demandSnapshot={date:requestedDay,rows:rows.filter(r=>r.service_date===requestedDay&&["La Tasca","Santori"].includes(r.venue)&&["lunch","dinner"].includes(r.shift)&&["high","normal"].includes(r.demand)),at:Date.now()};
  }catch{demandSnapshot={date:"",rows:[],at:0};}
  finally{demandBusy=false;render();}
 }
 const render=()=>{
  link.dataset.waitlist="false";link.hidden=false;link.style.removeProperty("display");foot.hidden=false;foot.style.removeProperty("display");thanks.hidden=true;dinnerLink.hidden=true;
  const day=localDay(),now=clock.format(new Date()),raw=document.documentElement.lang||"es",lang=raw.startsWith("pt")?"pt":raw.startsWith("en")?"en":"es",w=copy[lang];
  renderUpdateStamp(day,lang);
  renderNewYearGreeting(day,lang);
  renderDeckWeather(day,now,lang);
  banner.dataset.lunchPromo="false";dinnerNotice.hidden=true;
  const noWaitlistToday=day==="2026-12-30";
  const hideWaitingList=()=>{link.hidden=true;link.style.setProperty("display","none","important");link.removeAttribute("href");link.dataset.waitlist="false";foot.hidden=true;foot.style.setProperty("display","none","important");};
  // El aviso de lleno termina a las 23:00 hora argentina, sin reabrir reservas.
  const allFullTonight=state.loaded&&state.date===day&&state.pausedByShift.dinner.length===2&&state.deckPausedByShift.dinner&&now>="15:30"&&now<"23:00";
  document.documentElement.classList.toggle("deck-fully-booked-today",Boolean(allFullTonight));
  if(now>="23:00"){demandPanel.hidden=true;banner.hidden=true;return;}
  if(allFullTonight&&!orderPage){
   const t={
    es:{title:"¡Salones y Deck completos!",message:"Cena de hoy · La Tasca y Santori. Todos nuestros salones y el Deck están completos. Podés reservar para otra fecha.",thanks:"¡Gracias por elegirnos!"},
    en:{title:"Fully booked · Indoor dining and deck!",message:"Tonight · La Tasca and Santori. All dining rooms and the outdoor deck are fully booked. Please choose another date.",thanks:"Thank you for choosing us!"},
    pt:{title:"Salões e Deck lotados!",message:"Jantar de hoje · La Tasca e Santori. Todos os salões e o deck estão lotados. Reserve para outra data.",thanks:"Obrigado por nos escolher!"}
   }[lang];
   deckWeather.hidden=true;demandPanel.hidden=true;
   banner.hidden=false;banner.dataset.partial="false";banner.dataset.demand="false";banner.dataset.openVenue="false";
   eyebrow.textContent=({es:"CENA DE HOY",en:"TONIGHT",pt:"JANTAR DE HOJE"})[lang]+" · "+day.split("-").reverse().join("/");
   title.textContent=t.title;thanks.textContent=t.thanks;thanks.hidden=false;message.textContent=t.message;
   delay.hidden=true;actions.hidden=false;actions.style.display="";otherLink.hidden=true;dinnerLink.hidden=true;
   hideWaitingList();punctuality.textContent="";
   const next=new Date(day+"T12:00:00Z");next.setUTCDate(next.getUTCDate()+1);
   datesLink.hidden=false;datesLink.textContent=w.dates;datesLink.href="reservas.html?fecha="+next.toISOString().slice(0,10)+"#requestForm";
   return;
  }
  // Ventana excepcional de reservas online del sábado 2 de enero.
  if(day==="2027-01-02"&&!orderPage&&state.loaded&&state.date===day){
   const open=now<"20:30"&&state.pausedByShift.dinner.length<2;
   const t={
    es:{title:open?(now<"20:00"?"¡Te esperamos a las 20:00 hs!":"Consultá el turno de las 20:30 hs"):"Cena de hoy · Reservas online cerradas",message:open?"Por alta demanda trabajamos por turnos. Consultá el primer turno disponible (20:00 o 20:30, según cupo). Desde las 21:00 no recibimos nuevas reservas online.":"Los horarios de reserva online para esta noche están cerrados. ¡Gracias por elegirnos!",cta:"Consultar y reservar primer turno"},
    en:{title:open?(now<"20:00"?"Join us at 8 pm!":"Check the 8:30 pm seating"):"Tonight · Online bookings closed",message:open?"Due to high demand, we operate in seatings. Check availability at 8 or 8:30 pm. New online bookings from 9 pm onward are closed.":"Online bookings for tonight are closed. Thank you for choosing us!",cta:"Check & book early seating"},
    pt:{title:open?(now<"20:00"?"Esperamos você às 20h!":"Consulte o turno das 20h30"):"Jantar de hoje · Reservas online encerradas",message:open?"Devido à alta procura, trabalhamos por turnos. Consulte disponibilidade às 20h ou 20h30. A partir das 21h não aceitamos novas reservas online.":"As reservas online para esta noite estão encerradas. Obrigado por nos escolher!",cta:"Consultar e reservar primeiro turno"}
   }[lang];
   demandPanel.hidden=true;banner.hidden=false;banner.dataset.partial="false";banner.dataset.demand="false";banner.dataset.openVenue="false";
   eyebrow.textContent=({es:"HOY · CENA",en:"TODAY · DINNER",pt:"HOJE · JANTAR"})[lang]+" · 02/01/2027";
   title.textContent=t.title;message.textContent=t.message;delay.hidden=true;actions.hidden=false;actions.style.display="";
   hideWaitingList();punctuality.textContent="";otherLink.hidden=!open;
   if(open){otherLink.textContent=t.cta;otherLink.href="reservas.html?fecha="+day+"&turno=cena#requestForm";}
   datesLink.hidden=false;datesLink.textContent=w.dates;datesLink.href="reservas.html?fecha=2027-01-03#requestForm";
   return;
  }
  renderDemand(day,now,lang,w);
  // Disponibilidad comunicada por el equipo: solo cena del 27/12, sin reabrir el sistema.
  const deckOnly=day==="2026-12-27"&&now>="20:00"&&now<"23:00"&&(state.loaded&&state.date===day&&state.pausedByShift.dinner.length===2&&!state.deckPausedByShift?.dinner);
  if(deckOnly&&!orderPage){
   const d={
    es:{title:"Salones completos · Deck disponible",message:"Esta noche los salones de La Tasca y Santori están completos. Tenemos disponibilidad únicamente en el deck de La Tasca, sujeto a las condiciones climáticas.",cta:"Consultar disponibilidad del deck por WhatsApp",foot:"Reservas online pausadas por hoy. Confirmá tu mesa con nuestro equipo antes de venir.",prefill:"Hola, quisiera consultar disponibilidad para cenar hoy en el deck de La Tasca. Somos ___ personas. ¡Gracias!"},
    en:{title:"Indoor dining fully booked · Outdoor deck available",message:"Tonight the indoor dining rooms at La Tasca and Santori are fully booked. Seating is available only on La Tasca’s outdoor deck, weather permitting.",cta:"Check deck availability on WhatsApp",foot:"Online bookings are paused today. Please confirm your table with our team before arriving.",prefill:"Hello, is there a table available on La Tasca’s outdoor deck for dinner tonight? We are ___ guests. Thank you!"},
    pt:{title:"Salões lotados · Deck disponível",message:"Nesta noite, os salões do La Tasca e do Santori estão lotados. Temos disponibilidade somente no deck do La Tasca, conforme as condições climáticas.",cta:"Consultar disponibilidade do deck pelo WhatsApp",foot:"Reservas online pausadas hoje. Confirme sua mesa com nossa equipe antes de chegar.",prefill:"Olá, gostaria de consultar a disponibilidade para jantar hoje no deck do La Tasca. Somos ___ pessoas. Obrigado!"}
   }[lang];
   banner.hidden=false;banner.dataset.partial="true";banner.dataset.demand="false";banner.dataset.openVenue="false";
   eyebrow.textContent=w.eyebrow;title.textContent=d.title;thanks.textContent=w.thanks;thanks.hidden=false;message.textContent=d.message;
   delay.hidden=true;actions.hidden=false;actions.style.display="";otherLink.hidden=true;
   link.textContent=d.cta;link.href="https://wa.me/5492944788994?text="+encodeURIComponent(d.prefill);
   const next=new Date(day+"T12:00:00Z");next.setUTCDate(next.getUTCDate()+1);
   datesLink.hidden=false;datesLink.textContent=w.dates;datesLink.href="reservas.html?fecha="+next.toISOString().slice(0,10)+"#requestForm";
   foot.textContent=d.foot;punctuality.textContent="";
   return;
  }
  const shifts=(now<"15:30"?["lunch"]:[]).concat(now<"23:00"?["dinner"]:[]);
  const closed=state.date===day?state.pausedByShift:{lunch:[],dinner:[]};
  const active=shifts.filter(s=>closed[s].length>0);
  const deckShifts=shifts.filter(s=>state.deckPausedByShift?.[s]);
  if(!orderPage&&state.loaded&&!active.length&&deckShifts.length){
   banner.hidden=false;banner.dataset.partial="true";banner.dataset.demand="false";banner.dataset.openVenue="false";
   eyebrow.textContent=w.eyebrow;title.textContent=({es:"Deck · Reservas online pausadas",en:"Deck · Online bookings paused",pt:"Deck · Reservas online pausadas"})[lang];
   message.textContent=({es:"El Deck no recibe reservas online para ",en:"The Deck is not accepting online bookings for ",pt:"O Deck não recebe reservas online para "})[lang]+deckShifts.map(s=>w[s]).join(" / ")+". "+({es:"Consultá disponibilidad en los salones.",en:"Check availability indoors.",pt:"Consulte a disponibilidade nos salões."})[lang];
   delay.hidden=true;actions.hidden=false;actions.style.display="";otherLink.hidden=false;otherLink.textContent=w.book(w[deckShifts[0]],"La Tasca");otherLink.href="reservas.html?restaurante=La%20Tasca#requestForm";
   link.dataset.waitlist="true";link.textContent=w.cancel;link.href="https://wa.me/5492944788994?text="+encodeURIComponent(w.prefill(deckShifts.map(s=>w[s]).join(" / ")));datesLink.hidden=true;foot.textContent=w.foot+" "+({es:"Te avisaremos si se libera una mesa. La lista de espera no confirma una reserva.",en:"We will contact you if a table becomes available. Joining the waiting list does not confirm a booking.",pt:"Avisaremos se surgir uma mesa. A lista de espera não confirma a reserva."})[lang];punctuality.textContent="";if(noWaitlistToday)hideWaitingList();return;
  }
  banner.hidden=orderPage||!active.length||!state.loaded;
  if(banner.hidden)return;
  banner.dataset.partial="true";banner.dataset.demand="false";delay.hidden=true;actions.hidden=false;actions.style.display="";
  title.textContent=active.length===1?(closed[active[0]].length===2?w.both(w[active[0]]):w.one(w[active[0]],closed[active[0]][0])):w.title;
  const dateLabel=day.split("-").reverse().join("/");
  eyebrow.textContent=({es:"DISPONIBILIDAD DE MESAS",en:"TABLE AVAILABILITY",pt:"DISPONIBILIDADE DE MESAS"})[lang]+" · "+dateLabel;thanks.textContent=w.thanks;thanks.hidden=false;
  const candidate=active.find(s=>closed[s].length===1);
  const availableVenue=candidate&&closed[candidate].length===1?(closed[candidate][0]==="Santori"?"La Tasca":"Santori"):"";
  banner.dataset.openVenue=String(Boolean(availableVenue));
  const availableHigh=Boolean(availableVenue&&demandSnapshot.date===day&&Date.now()-demandSnapshot.at<=90000&&demandSnapshot.rows.some(r=>r.venue===availableVenue&&r.shift===candidate&&r.demand==="high"));
  if(availableVenue){title.textContent=availableVenue+" · "+(availableHigh?({es:"¡Pocos lugares!",en:"Limited availability!",pt:"Poucas vagas!"}[lang]):({es:"Consultá disponibilidad",en:"Check availability",pt:"Consulte a disponibilidade"}[lang]))+" · "+w[candidate];}
  punctuality.textContent=({es:"◷ "+"Te esperamos a horario. Guardamos tu mesa durante 15 minutos desde la hora reservada; pasado ese plazo, si no llegaste, la mesa se libera. Si vas a demorarte, avisanos por WhatsApp.",en:"◷ "+"Please arrive on time. We hold your table for 15 minutes from your booked time; after that, if you have not arrived, the table will be released. If you are running late, let us know on WhatsApp.",pt:"◷ "+"Esperamos você no horário. Guardamos sua mesa por 15 minutos a partir do horário reservado; depois desse prazo, se você não chegar, a mesa será liberada. Em caso de atraso, avise-nos pelo WhatsApp."})[lang];
  message.textContent=(availableVenue?w.status(w[candidate],closed[candidate])+". ":active.length>1?active.map(s=>w.status(w[s],closed[s])).join(" · ")+". ":"")+w.hint+(candidate?" "+w.open(w[candidate],availableVenue):"");
  if(candidate==="dinner"&&availableVenue)message.textContent+=" "+({es:"Recibimos comensales hasta las 23:30 hs, horario de cierre de cocina. Consultá disponibilidad antes de venir.",en:"We welcome diners until 11:30 PM, when the kitchen closes. Please check availability before coming.",pt:"Recebemos clientes até as 23h30, horário de fechamento da cozinha. Consulte a disponibilidade antes de vir."})[lang];
  otherLink.hidden=!candidate;
  if(candidate){const other=closed[candidate].length===1?(closed[candidate][0]==="Santori"?"La Tasca":"Santori"):"";otherLink.textContent=w.book(w[candidate],other);otherLink.href="reservas.html?fecha="+day+"&turno="+(candidate==="dinner"?"cena":"almuerzo")+(other?"&restaurante="+encodeURIComponent(other):"")+"#requestForm"}
  if(noWaitlistToday){message.textContent=active.map(s=>w.status(w[s],closed[s])).join(" · ")+". "+(candidate?w.open(w[candidate],availableVenue):({es:"Podés reservar para otra fecha.",en:"Please choose another date.",pt:"Escolha outra data."})[lang]);}
  const lunchVenues=[]; // Do not advertise available lunch in the closure notice.
  const tomorrow=new Date(day+"T12:00:00Z");tomorrow.setUTCDate(tomorrow.getUTCDate()+1);
  datesLink.hidden=false;datesLink.textContent=w.dates;datesLink.href="reservas.html?fecha="+tomorrow.toISOString().slice(0,10)+"#requestForm";
  link.dataset.waitlist="true";link.textContent=lunchVenues.length?({es:"Lista de espera · Cena · WhatsApp",en:"Dinner waiting list · WhatsApp",pt:"Lista de espera · Jantar · WhatsApp"})[lang]:w.cancel;link.href="https://wa.me/"+(active.length===1&&closed[active[0]].length===1&&closed[active[0]][0]==="Santori"?"5492944555129":"5492944788994")+"?text="+encodeURIComponent(w.prefill(active.map(s=>w[s]).join(" / ")));foot.textContent=w.foot+" "+({es:"Te avisaremos si se libera una mesa. La lista de espera no confirma una reserva.",en:"We will contact you if a table becomes available. Joining the waiting list does not confirm a booking.",pt:"Avisaremos se surgir uma mesa. A lista de espera não confirma a reserva."})[lang];
  if(!candidate){
   banner.dataset.openVenue="false";title.textContent=active.map(s=>closed[s].length===2?w.both(w[s]):w.one(w[s],closed[s][0])).join(" · ");
   if(active.length===1&&active[0]==="dinner"&&closed.dinner.length===2)title.textContent=({es:"Cena de hoy · Completa",en:"Tonight · Fully booked",pt:"Jantar de hoje · Lotado"})[lang];
   message.textContent=active.map(s=>w.status(w[s],closed[s])).join(" · ")+". "+({es:"Gracias por elegirnos. Podés consultar disponibilidad para otras fechas.",en:"Thank you for choosing us. Check availability for other dates.",pt:"Obrigado por nos escolher. Consulte a disponibilidade para outras datas."})[lang];
   otherLink.hidden=true;dinnerLink.hidden=true;hideWaitingList();punctuality.textContent="";
  }else if(noWaitlistToday){hideWaitingList();punctuality.textContent="";}
  // Antes del cierre de cocina, prioriza el almuerzo si las reservas siguen habilitadas.
   const lunchOpen=now<"15:30"&&closed.dinner.length===2&&closed.lunch.length<2&&publicStatusAt>0&&!publicStatusFailed&&Date.now()-publicStatusAt<=90000;
   if(homeAnchor&&lunchOpen){
    const venues=["La Tasca","Santori"].filter(v=>!closed.lunch.includes(v));
    const venue=venues.length===1?venues[0]:"";
    const t={
     es:{title:"¡Reservá tu almuerzo hoy!",available:venue?"Reservas abiertas en "+venue:"Reservas abiertas en La Tasca y Santori",message:"Te esperamos de 12:00 a 15:30 hs (cierre de cocina). Consultá los horarios disponibles.",dinner:"Cena de hoy · Salones completos. ¡Gracias por elegirnos!",cta:"Reservar almuerzo hoy"},
     en:{title:"Book your lunch today!",available:venue?"Bookings open at "+venue:"Bookings open at La Tasca and Santori",message:"Join us from 12:00 to 15:30 (kitchen closes). Check available times.",dinner:"Tonight · Fully booked. Thank you for choosing us!",cta:"Book lunch today"},
     pt:{title:"Reserve seu almoço hoje!",available:venue?"Reservas abertas em "+venue:"Reservas abertas no La Tasca e Santori",message:"Esperamos você das 12h às 15h30 (fechamento da cozinha). Consulte os horários disponíveis.",dinner:"Jantar de hoje · Salões lotados. Obrigado por nos escolher!",cta:"Reservar almoço hoje"}
    }[lang];
    hideWaitingList();punctuality.textContent="";
    banner.dataset.lunchPromo="true";banner.dataset.openVenue="true";
    title.textContent=t.title;thanks.textContent=t.available;thanks.hidden=false;
    const lunchHigh=demandSnapshot.date===day&&Date.now()-demandSnapshot.at<=90000&&demandSnapshot.rows.some(r=>r.shift==="lunch"&&venues.includes(r.venue)&&r.demand==="high");
    message.textContent=t.message+(lunchHigh?({es:" Alta demanda: reservá con anticipación.",en:" High demand: book ahead.",pt:" Alta procura: reserve com antecedência."})[lang]:"");
    dinnerNoticeTitle.textContent=({es:"CENA DE HOY · COMPLETA",en:"TONIGHT · FULLY BOOKED",pt:"JANTAR DE HOJE · LOTADO"})[lang];
    dinnerNoticeText.textContent=({es:"La Tasca y Santori · Salones llenos. ¡Gracias por elegirnos!",en:"La Tasca and Santori · Fully booked. Thank you for choosing us!",pt:"La Tasca e Santori · Salões lotados. Obrigado por nos escolher!"})[lang];
    dinnerNoticeDates.textContent=w.dates;dinnerNoticeDates.href=datesLink.href;datesLink.hidden=true;dinnerNotice.hidden=false;
    otherLink.hidden=false;otherLink.textContent=t.cta;otherLink.href="reservas.html?fecha="+day+"&turno=almuerzo"+(venue?"&restaurante="+encodeURIComponent(venue):"")+"#requestForm";
    demandPanel.hidden=true;
   }
   // El aviso verde concentra TODA la comunicación de la cena cuando el Deck recibe consultas.
   // El cartel principal queda dedicado al almuerzo; tras su cierre, sólo se muestra el Deck.
   if(homeAnchor&&!deckWeather.hidden&&closed.dinner.length===2){
    dinnerNotice.hidden=true;
    if(now>="15:30"){banner.hidden=true;}
    else if(closed.lunch.length===2){
     title.textContent=w.both(w.lunch);message.textContent=w.status(w.lunch,closed.lunch)+". "+w.thanks;
     thanks.hidden=true;otherLink.hidden=true;dinnerLink.hidden=true;hideWaitingList();
     datesLink.hidden=false;punctuality.textContent="";
    }
   }
 };
 const publish=()=>{window.reservationsPause=state;render();window.dispatchEvent(new CustomEvent("reservations:pausechange",{detail:state}))};
 const update=(rows)=>{
  const day=localDay(),by={lunch:[],dinner:[]},deck={lunch:false,dinner:false};
  if(!Array.isArray(rows)||rows.length!==6)return;
  for(const r of rows){if(r.service_date===day&&r.paused===true&&["La Tasca","Santori"].includes(r.venue)&&["lunch","dinner"].includes(r.shift)&&!by[r.shift].includes(r.venue))by[r.shift].push(r.venue)}
  for(const r of rows){if(r.service_date===day&&r.venue==="Deck"&&["lunch","dinner"].includes(r.shift))deck[r.shift]=r.paused===true;}
  const identities=new Set(rows.filter(r=>r&&r.service_date===day&&["La Tasca","Santori","Deck"].includes(r.venue)&&["lunch","dinner"].includes(r.shift)&&typeof r.paused==="boolean").map(r=>r.venue+"|"+r.shift));
  if(identities.size===6){publicStatusAt=Date.now();publicStatusFailed=false;}
  else publicStatusFailed=true;
  state={date:day,deckPausedByShift:deck,pausedVenues:by.lunch.filter(v=>by.dinner.includes(v)),pausedByShift:by,loaded:true};publish();
 };
 window.addEventListener("site:languagechange",render);
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 const expirePreviousDay=()=>{const day=localDay();if(state.date===day)return false;publicStatusAt=0;publicStatusFailed=false;state={date:day,pausedVenues:[],pausedByShift:{lunch:[],dinner:[]},loaded:false};publish();return true;};
 let busy=false;
 const refresh=async()=>{
  expirePreviousDay();if(busy)return;busy=true;const requestedDay=localDay();
  try{const resp=await fetch(endpoint,{method:"POST",headers:{"apikey":key,"authorization":"Bearer "+key,"content-type":"application/json"},body:"{}",cache:"no-store"});
   if(!resp.ok)throw new Error("Error de estado");const rows=await resp.json();
   if(!Array.isArray(rows)||rows.length!==6)throw new Error("Estado inválido");
   if(requestedDay!==localDay()){expirePreviousDay();return;}update(rows);
  }catch(e){publicStatusFailed=true;render();console.warn("No se pudo consultar el estado anónimo por turno.");}
  finally{busy=false;if(requestedDay!==localDay())void refresh();}
 };
 window.refreshReservationsPause=refresh;publish();
 if(!orderPage){refresh();refreshDemand();setInterval(refresh,10000);setInterval(refreshDemand,30000);}
 let lastClock=clock.format(new Date());
 setInterval(()=>{if(expirePreviousDay()&&!orderPage)void refresh();const now=clock.format(new Date());if(lastClock!==now){lastClock=now;render();}},1000);
 const resume=()=>{render();if(!orderPage){refresh();refreshDemand();}};
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)resume()});
 window.addEventListener("pageshow",resume);window.addEventListener("focus",resume);
})();