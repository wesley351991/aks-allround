/* Aanvragen-inbox: /exec-link hieronder invullen */
var ASK_INBOX_F='https://script.google.com/macros/s/AKfycbzxTCCP7C5m3yayTxBJ4HNeveS-Lto9TiiibR-jRFCcHprKPxnNSQ8hOcXg5uTPHIRQ/exec';
function askInboxF(o){if(!ASK_INBOX_F)return;try{fetch(ASK_INBOX_F,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)})}catch(e){}}
(function(){
var D={name:'',mail:'',phone:'',street:'',zip:'',place:'',km:'',home:'Eengezinswoning',notes:'',agree:false};
var F=[['name','Naam *','text','name',1],['mail','E-mailadres *','email','email',1],['phone','Telefoonnummer *','tel','tel',1],['street','Straat en huisnummer *','text','street-address',1],['zip','Postcode *','text','postal-code',1],['place','Plaats *','text','address-level2',1]];
window.AKSF={
 html:function(){
  var h='<form id="aksf" novalidate style="display:grid;gap:12px">';
  F.forEach(function(f){h+='<label style="display:grid;gap:5px;font-weight:700">'+f[1]+'<input id="af_'+f[0]+'" type="'+f[2]+'" autocomplete="'+f[3]+'" value="'+D[f[0]].replace(/"/g,'&quot;')+'" style="font:inherit;font-weight:500;padding:13px;border:2px solid #e3dfd6;border-radius:12px;background:#fff;color:#161512;width:100%"></label>'});
  h+='<label style="display:grid;gap:5px;font-weight:700">Afstand tot jouw adres (km)<input id="af_km" type="number" min="0" inputmode="numeric" value="'+D.km+'" placeholder="0" style="font:inherit;font-weight:500;padding:13px;border:2px solid #e3dfd6;border-radius:12px;background:#fff;color:#161512;width:100%"><small id="af_tr" style="font-weight:500;color:#6b665d">Transport: € 1,50 per km</small></label>';
  h+='<label style="display:grid;gap:5px;font-weight:700">Soort woning<select id="af_home" style="font:inherit;font-weight:500;padding:13px;border:2px solid #e3dfd6;border-radius:12px;background:#fff;color:#161512;width:100%">'+['Eengezinswoning','Appartement','Overig'].map(function(o){return '<option'+(D.home===o?' selected':'')+'>'+o+'</option>'}).join('')+'</select></label>';
  h+='<label style="display:grid;gap:5px;font-weight:700">Opmerkingen<textarea id="af_notes" rows="3" style="font:inherit;font-weight:500;padding:13px;border:2px solid #e3dfd6;border-radius:12px;background:#fff;color:#161512;width:100%" placeholder="Bijvoorbeeld bereikbaarheid of vragen. Foto\'s kun je daarna als bijlage in de e-mail zetten.">'+D.notes.replace(/</g,'&lt;')+'</textarea></label>';
  h+='<label style="display:flex;gap:10px;align-items:flex-start;font-weight:500"><input id="af_agree" type="checkbox"'+(D.agree?' checked':'')+' style="width:22px;height:22px;margin-top:3px;flex:none"><span>Ik ga akkoord dat ASK Allround mijn gegevens gebruikt om contact met mij op te nemen over deze offerte. *</span></label>';
  h+='<div id="af_err" role="alert" style="color:#b3261e;font-weight:700" hidden></div>';
  h+='<button type="submit" class="btn cu" style="width:100%">Verstuur aanvraag</button>';
  h+='<a class="btn ghost" id="af_wa" target="_blank" rel="noopener" style="text-align:center;text-decoration:none">Of stuur via WhatsApp</a>';
  h+='<p class="hint" style="margin:0">Je aanvraag komt direct bij ons binnen. Foto\'s sturen? Mail ze naar info@askallround.nl of app ons.</p>';
  h+='<div id="af_ok" style="background:#e8f3e6;border-radius:12px;padding:12px;font-weight:600" hidden>Bedankt! Je e-mailapp is geopend. Verstuur de e-mail om de aanvraag bij ons te melden. Lukt het niet? Bel 06 41 07 14 86.</div>';
  h+='</form>';
  return h},
 bind:function(get){
  var f=document.getElementById('aksf');if(!f)return;
  function save(){F.forEach(function(x){D[x[0]]=document.getElementById('af_'+x[0]).value});D.notes=document.getElementById('af_notes').value;D.km=document.getElementById('af_km').value;D.home=document.getElementById('af_home').value;var k=parseFloat(D.km)||0;document.getElementById('af_tr').textContent='Transport: € 1,50 per km'+(k?' = € '+(k*1.5).toFixed(2).replace('.',','):'');D.agree=document.getElementById('af_agree').checked}
  function text(){var s=get(),t='Offerte-aanvraag via askallround.nl: '+s.title+'\n\n'+s.text+'\n\nGEGEVENS\nNaam: '+D.name+'\nE-mail: '+D.mail+'\nTelefoon: '+D.phone+'\nAdres: '+D.street+', '+D.zip+' '+D.place+'\nSoort woning: '+D.home+'\nAfstand: '+(D.km||'0')+' km (transport € '+((parseFloat(D.km)||0)*1.5).toFixed(2).replace('.',',')+')'+(D.notes?'\nOpmerkingen: '+D.notes:'');return {s:s,t:t}}
  function wa(){save();document.getElementById('af_wa').href='https://wa.me/31641071486?text='+encodeURIComponent(text().t)}
  f.oninput=wa;wa();
  f.onsubmit=function(e){e.preventDefault();save();var err=document.getElementById('af_err'),bad=null;
   F.forEach(function(x){var el=document.getElementById('af_'+x[0]);el.style.borderColor='#e3dfd6';var v=D[x[0]].trim();if(!v||(x[2]==='email'&&!/^\S+@\S+\.\S+$/.test(v))){el.style.borderColor='#b3261e';if(!bad)bad=el}});
   if(!bad&&!D.agree)bad=document.getElementById('af_agree');
   if(bad){err.hidden=false;err.textContent='Vul alle velden met * in en ga akkoord.';bad.focus();return}
   err.hidden=true;var r=text();try{askInboxF({naam:D.name,telefoon:D.phone,email:D.mail,adres:D.street,postcode:D.zip,plaats:D.place,dienst:r.s.title,omschrijving:r.t})}catch(x){}var btn=f.querySelector('button[type=submit]'),ok=document.getElementById('af_ok');
   var url='mailto:info@askallround.nl?subject='+encodeURIComponent('Offerte-aanvraag: '+r.s.title+' ('+D.name+')')+'&body='+encodeURIComponent(r.t);
   btn.disabled=true;btn.textContent='Versturen...';
   fetch('https://formsubmit.co/ajax/info@askallround.nl',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({_subject:'Offerte-aanvraag: '+r.s.title+' ('+D.name+')',_template:'box',_captcha:'false',Naam:D.name,Email:D.mail,Telefoon:D.phone,_replyto:D.mail,Aanvraag:r.t})})
   .then(function(x){return x.json()}).then(function(j){if(!(j&&(j.success===true||j.success==='true')))throw 0;ok.textContent='Bedankt! Je aanvraag is verstuurd. We nemen zo snel mogelijk contact met je op. Liever direct? Bel 06 41 07 14 86.';ok.hidden=false;btn.textContent='Aanvraag verstuurd'})
   .catch(function(){btn.disabled=false;btn.textContent='Verstuur aanvraag';try{(window.top||window).location.href=url}catch(x){location.href=url}ok.textContent='Je e-mailapp is geopend. Verstuur de e-mail om de aanvraag bij ons te melden. Lukt het niet? Bel 06 41 07 14 86.';ok.hidden=false})}
 }
};
})();
