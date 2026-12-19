const $=id=>document.getElementById(id),canvas=$('scene'),ctx=canvas.getContext('2d');
const n=(key,label,value,min,max,step=.1)=>({key,label,value,min,max,step});
const s=(key,label,options)=>({key,label,options});
const palette=['Licht eiken','Teak','Walnoot','Antraciet','Wit','Grijs'];
const shades=['#c5a879','#af7947','#684733','#373b3f','#e6e2d9','#939598'];
const color=s('color','Kleur / afwerking',palette);
const wall=[n('width','Breedte (m)',4,0.5,15),n('height','Hoogte (m)',2.5,.5,6)];
const shapeIcons=[1,2,3,4].map(k=>'<svg viewBox="0 0 60 46" width="64" height="48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true">'+Array.from({length:k},(_,m)=>{const x=30+(m-(k-1)/2)*11;return '<path d="M'+x+' 6V40"/>'}).join('')+'</svg>').concat(['<path d="M10 36H48V10"/>','<path d="M12 36V10H48V36"/>','<path d="M8 12H52M30 12V38"/>'].map(p=>'<svg viewBox="0 0 60 46" width="64" height="48" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="square" aria-hidden="true">'+p+'</svg>'));
const woodSw=[['#c9ae52','#a39055'],['#a45a3c','#8a4a30'],['#b98550','#9d6e40'],['#26282a','#161718']].map(c=>'<span style="display:block;width:64px;height:48px;border-radius:6px;background:repeating-linear-gradient(90deg,'+c[0]+' 0 9px,'+c[1]+' 9px 11px)"></span>');
const gateSw=[null,'#c9ae52','#a45a3c','#b98550','#26282a'].map((c,k)=>k===0?'<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><path d="M8 38H56" stroke="#8d8d86" stroke-width="3"/><path d="M22 14L42 34M42 14L22 34" stroke="#b8b6ad" stroke-width="3" stroke-linecap="round"/></svg>':'<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><rect x="4" y="6" width="6" height="38" fill="#cfcdc4"/><rect x="54" y="6" width="6" height="38" fill="#cfcdc4"/><rect x="14" y="10" width="36" height="32" fill="'+c+'" stroke="#00000040"/><path d="M14 16H50M14 36H50" stroke="#00000055" stroke-width="2"/><path d="M14 36L50 16" stroke="#00000055" stroke-width="2"/><circle cx="45" cy="26" r="1.8" fill="#d8d2c4"/></svg>');
const capSw=['<img src="assets/cap-vlak.webp" width="96" height="43" alt="" loading="lazy" style="border-radius:6px;display:block;width:100%;height:auto">','<img src="assets/cap-piramide.webp" width="96" height="43" alt="" loading="lazy" style="border-radius:6px;display:block;width:100%;height:auto">','<img src="assets/cap-kegel.webp" width="96" height="43" alt="" loading="lazy" style="border-radius:6px;display:block;width:100%;height:auto">','<img src="assets/cap-rond.webp" width="96" height="43" alt="" loading="lazy" style="border-radius:6px;display:block;width:100%;height:auto">','<img src="assets/cap-sponning.webp" width="96" height="43" alt="" loading="lazy" style="border-radius:6px;display:block;width:100%;height:auto">'];
const styleSw=['<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><rect x="4" y="8" width="7" height="38" fill="#9b9c97" stroke="#6f706b" stroke-width="1"/><rect x="53" y="8" width="7" height="38" fill="#9b9c97" stroke="#6f706b" stroke-width="1"/><rect x="11" y="34" width="42" height="12" fill="#c8c9c3" stroke="#6f706b" stroke-width="1"/><path d="M13 10V34M20 10V34M27 10V34M34 10V34M41 10V34M48 10V34" stroke="#a39055" stroke-width="5"/></svg>','<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><rect x="4" y="8" width="7" height="38" fill="#7d6a3d"/><rect x="53" y="8" width="7" height="38" fill="#7d6a3d"/><path d="M14 10V46M21 10V46M28 10V46M35 10V46M42 10V46M49 10V46" stroke="#a39055" stroke-width="5"/></svg>','<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><rect x="4" y="8" width="56" height="38" fill="#a7a8a2" stroke="#6f706b" stroke-width="1"/><path d="M4 18H60M4 28H60M4 38H60" stroke="#85867f" stroke-width="1.5"/><rect x="4" y="8" width="7" height="38" fill="#9b9c97" stroke="#6f706b" stroke-width="1"/><rect x="53" y="8" width="7" height="38" fill="#9b9c97" stroke="#6f706b" stroke-width="1"/></svg>','<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><rect x="2" y="8" width="11" height="38" fill="#9b9c97" stroke="#6f706b" stroke-width="1"/><rect x="51" y="8" width="11" height="38" fill="#9b9c97" stroke="#6f706b" stroke-width="1"/><path d="M16 10V46M22 10V46M28 10V46M34 10V46M40 10V46M46 10V46" stroke="#a39055" stroke-width="5"/></svg>'];
const swingSw=['<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><path d="M8 38H56" stroke="#8d8d86" stroke-width="3"/><rect x="9" y="34" width="5" height="8" fill="#3d4144"/><path d="M11 34V8" stroke="#a45a3c" stroke-width="5"/><path d="M13 34Q34 34 34 12" stroke="#8d8d86" stroke-width="1.5" stroke-dasharray="3 3" fill="none"/><path d="M16 36H52" stroke="#cfcdc4" stroke-width="4"/></svg>','<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><path d="M8 38H56" stroke="#8d8d86" stroke-width="3"/><rect x="50" y="34" width="5" height="8" fill="#3d4144"/><path d="M53 34V8" stroke="#a45a3c" stroke-width="5"/><path d="M51 34Q30 34 30 12" stroke="#8d8d86" stroke-width="1.5" stroke-dasharray="3 3" fill="none"/><path d="M12 36H48" stroke="#cfcdc4" stroke-width="4"/></svg>'];
const slopeSw=['<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><path d="M8 38V16H56V38Z" fill="#c9ae52" stroke="#8d7a3a" stroke-width="1.5"/></svg>','<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><path d="M8 38V30L56 12V38Z" fill="#c9ae52" stroke="#8d7a3a" stroke-width="1.5"/></svg>','<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><path d="M8 38V12L56 30V38Z" fill="#c9ae52" stroke="#8d7a3a" stroke-width="1.5"/></svg>'];
const heightSw=['<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><rect x="22" y="24.0" width="36" height="20.0" fill="#c9ae52" stroke="#8d7a3a"/><rect x="20" y="23.0" width="4" height="21.0" fill="#3d4144"/><rect x="56" y="23.0" width="4" height="21.0" fill="#3d4144"/><circle cx="11" cy="5" r="3" fill="#8d8d86"/><rect x="8" y="9" width="6" height="35" rx="2" fill="#8d8d86"/><path d="M4 44H60" stroke="#8d8d86" stroke-width="2"/></svg>','<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><rect x="22" y="8.0" width="36" height="36.0" fill="#c9ae52" stroke="#8d7a3a"/><rect x="20" y="7.0" width="4" height="37.0" fill="#3d4144"/><rect x="56" y="7.0" width="4" height="37.0" fill="#3d4144"/><circle cx="11" cy="5" r="3" fill="#8d8d86"/><rect x="8" y="9" width="6" height="35" rx="2" fill="#8d8d86"/><path d="M4 44H60" stroke="#8d8d86" stroke-width="2"/></svg>','<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><rect x="22" y="4.0" width="36" height="40.0" fill="#c9ae52" stroke="#8d7a3a"/><rect x="20" y="3.0" width="4" height="41.0" fill="#3d4144"/><rect x="56" y="3.0" width="4" height="41.0" fill="#3d4144"/><circle cx="11" cy="5" r="3" fill="#8d8d86"/><rect x="8" y="9" width="6" height="35" rx="2" fill="#8d8d86"/><path d="M4 44H60" stroke="#8d8d86" stroke-width="2"/></svg>'];
const concSw=['#3d4144','#f2f1ec','#1f2224'].map(c=>'<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><rect x="25" y="6" width="14" height="40" fill="'+c+'" stroke="#8d8d86" stroke-width="1"/><rect x="23" y="3" width="18" height="5" fill="'+c+'" stroke="#8d8d86" stroke-width="1"/></svg>');
const plateSw=[1,2].map(k=>'<svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true"><rect width="64" height="48" rx="6" fill="#e9e7e0"/><rect x="6" y="4" width="7" height="42" fill="#3d4144"/><rect x="51" y="4" width="7" height="42" fill="#3d4144"/><path d="M16 6V'+(46-k*13)+'M22 6V'+(46-k*13)+'M28 6V'+(46-k*13)+'M34 6V'+(46-k*13)+'M40 6V'+(46-k*13)+'M46 6V'+(46-k*13)+'" stroke="#a39055" stroke-width="5"/>'+(k===1?'<rect x="13" y="33" width="38" height="13" fill="#8d8e89" stroke="#6f706b"/>':'<rect x="13" y="20" width="38" height="13" fill="#8d8e89" stroke="#6f706b"/><rect x="13" y="33" width="38" height="13" fill="#9d9e99" stroke="#6f706b"/>')+'</svg>');
const projects={
 timber:{name:'Timmerwerk op maat',image:'wood',job:'Timmerwerk op maat',fields:[n('width','Breedte (m)',1.8,.3,5),n('height','Hoogte (m)',2,.4,3),n('depth','Diepte (m)',.35,.15,1,.05),n('shelves','Aantal legplanken',4,1,10,1),color]},
 floor:{name:'Laminaat',image:'floor',job:'Laminaat leggen',fields:[n('width','Breedte kamer (m)',4,1,15),n('depth','Lengte kamer (m)',5,1,15),s('style','Legpatroon',['Rechte planken','Visgraat']),color,s('extras','Plinten',['Met plinten','Zonder plinten'])]},
 stairs:{name:'Houten trapbekleding',image:'stairs',job:'Houten trapbekleding',fields:[n('steps','Aantal treden',13,3,20,1),n('width','Trapbreedte (m)',.9,.6,1.8,.05),s('style','Bestaande trap',['Dichte trap','Open trap']),s('color','Houten overzettreden – kleur',['Eiken naturel','Licht eiken','Gerookt eiken','Donker eiken','Walnoot','Vergrijsd eiken']),s('extras','Stootborden',['Bijpassend hout','Wit','Zwart']),s('remove','Oude bekleding',['Blanco trap / al verwijderd','Oude bekleding verwijderen'])]},
 panels:{name:'Wandpanelen',image:'panels',job:'Wandpanelen',fields:[...wall,s('style','Paneeltype',['Akoestische lattenpanelen','Decoratieve wandpanelen','Accentwand']),color]},
 rabat:{name:'Rabat gevelbekleding',image:'rabat',job:'Rabat gevelbekleding',fields:[...wall,s('style','Materiaal',['Houten rabat','Composiet rabat']),color,s('direction','Montagerichting',['Horizontaal','Verticaal'])]},
 canopy:{name:'Overkapping & veranda',image:'wood',job:'Douglas overkapping / veranda',fields:[n('width','Breedte (m)',6,2,12),n('depth','Diepte (m)',3,1.5,8),n('height','Hoogte (m)',2.5,2,4),s('style','Type',['Vrijstaande Douglas overkapping','Aangebouwde Douglas overkapping','Met zijwanden','Alleen montage']),s('color','Materiaal & kleur',['Douglas naturel','Douglas geolied','Douglas donkerbruin','Aluminium antraciet','Aluminium wit','Aluminium zwart']),s('extras','Dak',['Dak gesloten','Open balken','Glasdak']),s('roofshape','Dakvorm',['Plat dak met dakrand','Schuin dak']),s('braces','Korbelen',['Met korbelen','Zonder korbelen']),s('left','Zijkant links',['Open','Douglas lamellen','Glazen schuifdeuren','Vast glas','Zwart rabat']),s('right','Zijkant rechts',['Open','Douglas lamellen','Glazen schuifdeuren','Vast glas','Zwart rabat']),s('front','Voorkant',['Open','Douglas lamellen','Glazen schuifdeuren','Vast glas','Zwart rabat']),s('back','Achterkant (vrijstaand)',['Open','Douglas lamellen','Glazen schuifdeuren','Vast glas','Zwart rabat'])]},
 cine:{name:'Cinewall',image:'cine',job:'Cinewall',fields:[...wall,n('depth','Diepte wand (m)',.35,.15,.8,.05),s('style','Uitvoering',['Zonder sfeerhaard of vakken','Zonder sfeerhaard, met vakken','Met sfeerhaard, zonder vakken','Met sfeerhaard en vakken','Met sfeerhaard, vakken en ledverlichting']),color]},
 fence:{name:'Hout- en betonschutting',image:'schutting',job:'Hout- en betonschutting',fields:[{...s('shape','Vorm van de schutting',['1 lijn','2 lijnen','3 lijnen','4 lijnen','L-vorm','U-vorm','T-vorm','L-vorm + losse lijn']),tiles:shapeIcons},n('width','Lengte zijde A (m)',6,1,30),n('depth','Lengte zijde B (m)',4,1,30),n('side','Lengte zijde C (m)',4,1,30),n('len4','Lengte zijde D (m)',4,1,30),{...n('height','Hoogte inclusief onderplaat (m)',2,.9,2.4,.1),tiles:heightSw.filter((_,i)=>i!==1),vals:[1,2],names:['Laag · 1 meter incl. plaat','Hoog · 2 meter incl. plaat']},{...s('post','Paalkleur (beton)',['Antraciet','Wit','Gecoat']),tiles:concSw},{...s('slope','Bovenkant van de schutting',['Recht','Schuin aflopend naar links','Schuin aflopend naar rechts']),tiles:slopeSw},n('drop','Hoogteverschil schuin (m)',.4,.1,1,.05),{...s('plate','Onderplaat',['Enkele onderplaat','Dubbele onderplaat']),tiles:plateSw},s('direction','Plankrichting',['Verticaal','Horizontaal']),s('planks','Aantal planken',['21 planken','23 planken · + € 15 per meter']),{...s('cap','Paalkap',['Vlak','Piramide','Kegel','Halfrond','Doorlopende sponning']),tiles:capSw},{...s('color','Houtsoort (vanaf-prijs per meter)',['Grenen – vanaf € 110','Red class wood – vanaf € 120','Douglas – vanaf € 125','Zwart – vanaf € 135']),tiles:woodSw},{...s('extras','Poort in zijde A (los te kiezen)',['Geen poort','Grenen poort – vanaf € 370','Red class poort – vanaf € 390','Douglas poort – vanaf € 425','Zwarte poort – vanaf € 450']),tiles:gateSw},{...s('swing','Poort draait open naar',['Links open','Rechts open']),tiles:swingSw},s('remove','Oude schutting',['Geen oude schutting','Oude schutting slopen'])]},
 facade:{name:'Composiet gevelbekleding',image:'facade',job:'Composiet gevelbekleding',rate:250,fields:[...wall,s('style','Profiel',['Rhombus verticaal','Rhombus horizontaal','Houtnerf verticaal','Houtnerf horizontaal']),color]}
};
let kind='floor',yaw=-.55,pitch=.55,drag=null;
const initial=new URLSearchParams(location.search).get('type');if(projects[initial])kind=initial;
const euro=v=>new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR'}).format(v);
function shade(hex,f){return '#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(hex.slice(i,i+2),16)*f))).toString(16).padStart(2,'0')).join('')}
const PRESETS_BY={fence:[{n:'Grenen met betonpalen',v:{width:6,height:2,style:0,direction:0,color:0,extras:0}},{n:'Zwart horizontaal',v:{width:6,height:2,style:0,direction:1,color:3,extras:0}},{n:'Douglas met poort',v:{width:6,height:2,style:0,direction:0,color:2,extras:3}},{n:'Red class horizontaal',v:{width:6,height:2,style:1,direction:1,color:1,extras:0}}],canopy:[
 {n:'Plat dak, open',v:{width:5,depth:3,height:2.6,style:0,color:0,extras:0,roofshape:0,braces:0,left:0,right:0,front:0,back:0}},
 {n:'Zwarte wand',v:{width:6,depth:3,height:2.6,style:0,color:0,extras:0,roofshape:0,braces:0,left:0,right:4,front:0,back:4}},
 {n:'Zwart & hout',v:{width:5,depth:3.5,height:2.6,style:0,color:1,extras:0,roofshape:0,braces:0,left:4,right:4,front:0,back:4}},
 {n:'Tuinkamer met glas',v:{width:5,depth:3.5,height:2.6,style:0,color:1,extras:0,roofshape:0,braces:0,left:2,right:2,front:2,back:3}},
 {n:'Veranda antraciet',v:{width:6,depth:3.5,height:2.6,style:1,color:3,extras:2,roofshape:1,braces:1,left:2,right:2,front:0,back:0}},
 {n:'Veranda wit',v:{width:5,depth:3,height:2.6,style:1,color:4,extras:2,roofshape:1,braces:1,left:3,right:3,front:0,back:0}},
 {n:'Open pergola',v:{width:5,depth:4,height:2.6,style:0,color:2,extras:1,roofshape:1,braces:0,left:0,right:0,front:0,back:0}},
 {n:'Privacy lamellen',v:{width:4,depth:3,height:2.5,style:0,color:0,extras:0,roofshape:1,braces:0,left:1,right:1,front:0,back:1}},
 {n:'Aangebouwd zwart',v:{width:5,depth:3,height:2.5,style:1,color:5,extras:1,roofshape:1,braces:1,left:1,right:0,front:0,back:0}}],
 floor:[{n:'Licht eiken recht',v:{width: 4, depth: 5, style: 0, color: 0, extras: 0}},
 {n:'Teak visgraat',v:{width: 4, depth: 5, style: 1, color: 1, extras: 0}},
 {n:'Walnoot recht',v:{width: 3.5, depth: 5, style: 0, color: 2, extras: 0}},
 {n:'Antraciet modern',v:{width: 4, depth: 4.5, style: 0, color: 3, extras: 1}},
 {n:'Wit en licht',v:{width: 4, depth: 5, style: 0, color: 4, extras: 0}},
 {n:'Grijs visgraat',v:{width: 4.5, depth: 5.5, style: 1, color: 5, extras: 0}}],
 stairs:[{n:'Eiken met wit stootbord',v:{steps: 13, width: 0.9, style: 0, color: 0, extras: 1, remove: 0}},
 {n:'Gerookt eiken zwart',v:{steps: 13, width: 0.9, style: 0, color: 2, extras: 2, remove: 0}},
 {n:'Donker eiken open trap',v:{steps: 14, width: 0.9, style: 1, color: 3, extras: 0, remove: 0}},
 {n:'Walnoot dichte trap',v:{steps: 13, width: 1, style: 0, color: 4, extras: 0, remove: 1}},
 {n:'Vergrijsd eiken wit',v:{steps: 12, width: 0.9, style: 0, color: 5, extras: 1, remove: 0}},
 {n:'Licht eiken bijpassend',v:{steps: 13, width: 0.9, style: 0, color: 1, extras: 0, remove: 0}}],
 panels:[{n:'Akoestisch licht eiken',v:{width: 4, height: 2.5, style: 0, color: 0}},
 {n:'Akoestisch walnoot',v:{width: 4, height: 2.5, style: 0, color: 2}},
 {n:'Decoratief wit',v:{width: 3.5, height: 2.5, style: 1, color: 4}},
 {n:'Accentwand teak',v:{width: 3, height: 2.6, style: 2, color: 1}},
 {n:'Antraciet lamellen',v:{width: 4, height: 2.5, style: 0, color: 3}},
 {n:'Decoratief grijs',v:{width: 3.5, height: 2.5, style: 1, color: 5}}],
 rabat:[{n:'Hout licht eiken',v:{width: 5, height: 2.5, style: 0, color: 0, direction: 0}},
 {n:'Zwart houten rabat',v:{width: 5, height: 2.5, style: 0, color: 3, direction: 0}},
 {n:'Composiet antraciet',v:{width: 5, height: 2.5, style: 1, color: 3, direction: 0}},
 {n:'Verticaal teak',v:{width: 4, height: 2.8, style: 0, color: 1, direction: 1}},
 {n:'Composiet grijs verticaal',v:{width: 4, height: 2.8, style: 1, color: 5, direction: 1}},
 {n:'Wit rabat',v:{width: 5, height: 2.5, style: 0, color: 4, direction: 0}}],
 facade:[{n:'Rhombus teak verticaal',v:{width: 5, height: 2.8, style: 0, color: 1}},
 {n:'Rhombus antraciet horizontaal',v:{width: 5, height: 2.8, style: 1, color: 3}},
 {n:'Houtnerf walnoot',v:{width: 5, height: 2.8, style: 2, color: 2}},
 {n:'Houtnerf licht eiken horizontaal',v:{width: 5, height: 2.8, style: 3, color: 0}},
 {n:'Rhombus grijs verticaal',v:{width: 5, height: 2.8, style: 0, color: 5}},
 {n:'Houtnerf antraciet',v:{width: 5, height: 2.8, style: 2, color: 3}}],
 cine:[{n:'Eenvoudig wit',v:{width: 4, height: 2.5, depth: 0.35, style: 0, color: 4}},
 {n:'Met vakken eiken',v:{width: 4, height: 2.5, depth: 0.35, style: 1, color: 0}},
 {n:'Sfeerhaard antraciet',v:{width: 4, height: 2.5, depth: 0.35, style: 2, color: 3}},
 {n:'Haard en vakken walnoot',v:{width: 4.5, height: 2.6, depth: 0.35, style: 3, color: 2}},
 {n:'Compleet met ledverlichting',v:{width: 4.5, height: 2.6, depth: 0.4, style: 4, color: 5}}],
 timber:[{n:'Wandkast eiken',v:{width: 1.8, height: 2, depth: 0.35, shelves: 4, color: 0}},
 {n:'Plankenrek walnoot',v:{width: 2.4, height: 2, depth: 0.3, shelves: 6, color: 2}},
 {n:'Antraciet kast',v:{width: 1.5, height: 2.2, depth: 0.4, shelves: 3, color: 3}},
 {n:'Wit rek',v:{width: 1.2, height: 1.8, depth: 0.3, shelves: 5, color: 4}}]};
const PR=()=>PRESETS_BY[kind]||[];
function applyPreset(i){const p=PR()[i];if(!p)return;for(const [k,v] of Object.entries(p.v)){const el=$(k);if(el)el.value=String(v)}document.querySelectorAll('.presets button').forEach((b,x)=>b.classList.toggle('on',x===i));update()}
function showPresets(){const old=$('presets');if(old)old.remove();if(!PR().length)return;const box=document.createElement('div');box.id='presets';box.className='presets';const t=document.createElement('div');t.className='ptitle';t.textContent='Voorbeeldmodellen';box.append(t);PR().forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=p.n;b.onclick=()=>applyPreset(i);box.append(b)});$('fields').before(box)}
function setProject(key){if(window.__ready&&(key==='cine'||key==='canopy'||key==='stairs'||key==='facade'||key==='floor'||key==='rabat'||key==='panels'||key==='fence')&&window.parent!==window&&new URLSearchParams(location.search).get('view')!=='only'){try{parent.postMessage({aksEvent:'switch-studio',type:key},location.origin);return}catch(e){}}kind=key;document.querySelectorAll('.choice').forEach(b=>{b.classList.toggle('active',b.dataset.key===key);b.setAttribute('aria-pressed',String(b.dataset.key===key))});$('configTitle').textContent=projects[key].name+' samenstellen';$('fields').replaceChildren();for(const f of projects[key].fields){const label=document.createElement('label');label.htmlFor=f.key;label.textContent=f.label;const input=document.createElement(f.options?'select':'input');input.id=f.key;if(f.options)f.options.forEach((o,i)=>input.add(new Option(o,i)));else{input.type='number';input.value=f.value;input.min=f.min;input.max=f.max;input.step=f.step}input.addEventListener('input',update);$('fields').append(label,input);if(f.tiles){if(!f.vals)input.hidden=true;const box=document.createElement('div');box.className='tiles';box.dataset.for=f.key;if(f.vals)box.dataset.vals=JSON.stringify(f.vals);(f.options||f.names).forEach((o,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=f.tiles[i]+'<small>'+o.replace(' – vanaf',' · vanaf')+'</small>';b.onclick=()=>{input.value=String(f.vals?f.vals[i]:i);input.dispatchEvent(new Event('input'))};box.append(b)});$('fields').append(box)}}yaw=-.55;pitch=.55;showPresets();update()}
function state(){let o={};if(kind==='fence')o.style=0;for(const f of projects[kind].fields){const input=$(f.key);if(!input){o[f.key]=f.value||0;continue}o[f.key]=f.options?Number(input.value):Math.max(f.min,Math.min(f.max,Number(input.value)||f.value));}return o}
const fenceLen=a=>+([a.width,a.width+a.depth,a.width+a.depth+a.side,a.width+a.depth+a.side+a.len4,a.width+a.depth,a.width+a.depth+a.side,a.width+a.depth,a.width+a.depth+a.side][a.shape]).toFixed(1);
const fenceRate=a=>a.style===2?0:[110,120,125,135][a.color]+(a.direction===1?15:0)-(a.height<1.5?10:0)+(a.plate===1?20:0)+(a.planks===1?15:0);
function quoteState(){const a=state(),p=projects[kind];const qty=kind==='fence'?fenceLen(a):kind==='stairs'?a.steps:['cine','timber'].includes(kind)?1:kind==='floor'||kind==='canopy'?+(a.width*a.depth).toFixed(2):+(a.width*a.height).toFixed(2);const unit=kind==='fence'?'m':kind==='stairs'?'treden':['cine','timber'].includes(kind)?'stuks':'m²';return{job:p.job,qty,unit,rate:kind==='fence'?fenceRate(a):undefined,gate:kind==='fence'&&a.extras>0&&a.style!==2?a.extras:0,swing:a.swing===1?'rechts open':'links open',option:kind==='fence'?(a.style===2?4:a.color):kind==='stairs'?1-a.style:a.style||0,details:p.fields.filter(f=>!($(f.key)&&$(f.key).hidden&&!f.tiles)&&!(f.key==='swing'&&a.extras===0)&&!(f.key==='drop'&&a.slope===0)&&!(f.key==='slope'&&a.direction!==0)).map(f=>f.label.replace(/ \(m\)/,'')+': '+(f.options?f.options[a[f.key]]:a[f.key]+(f.label.includes('(m)')?' m':''))).join('; ')}}
if(new URLSearchParams(location.search).get('fixed'))document.documentElement.classList.add('fixed');
function syncTiles(){if(kind==='fence'&&$('slope')){const dirOn=Number($('direction').value)===0,on=dirOn,dropOn=dirOn&&Number($('slope').value)>0;$('slope').hidden=true;const l=document.querySelector('label[for=slope]');if(l)l.hidden=!on;const t=document.querySelector('.tiles[data-for=slope]');if(t)t.hidden=!on;$('drop').hidden=!dropOn;const l2=document.querySelector('label[for=drop]');if(l2)l2.hidden=!dropOn}if(kind==='fence'&&$('swing')){const on=Number($('extras').value)>0;$('swing').hidden=true;const l=document.querySelector('label[for=swing]');if(l)l.hidden=!on;const t=document.querySelector('.tiles[data-for=swing]');if(t)t.hidden=!on}if(kind==='fence'&&$('shape')){const sh=Number($('shape').value),need=[1,2,3,4,2,3,2][sh];[['depth',2],['side',3],['len4',4]].forEach(([k,m])=>{const on=need>=m;if($(k)){$(k).hidden=!on;const l=document.querySelector('label[for='+k+']');if(l)l.hidden=!on}})}document.querySelectorAll('#fields .tiles').forEach(bx=>{const v=Number($(bx.dataset.for).value),vals=bx.dataset.vals?JSON.parse(bx.dataset.vals):null;[...bx.children].forEach((b,i)=>b.classList.toggle('on',vals?Math.abs(vals[i]-v)<.001:i===v))})}
function update(){syncTiles();const data=quoteState();$('quantity').textContent=data.qty.toLocaleString('nl-NL')+' '+data.unit;const rr=kind==='fence'?fenceRate(state()):projects[kind].rate;$('estimate').textContent=rr?(kind==='fence'?'Vanaf ':'')+euro(data.qty*rr):'Op aanvraag';draw()}
function draw(){if(kind==='fence'&&!window.__pm){pitch=.8;yaw=.75;window.__pm=1}const a=state(),rect=canvas.getBoundingClientRect(),W=rect.width,H=rect.height;if(!W||!H)return;const dpr=Math.min(Math.max(devicePixelRatio||1,2),3);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);if(kind==='fence'){const nt=!!window.__night,g=ctx.createLinearGradient(0,0,0,H);if(nt){g.addColorStop(0,'#101a33');g.addColorStop(.55,'#27375a');g.addColorStop(1,'#2d3d4e')}else{g.addColorStop(0,'#a9cce4');g.addColorStop(.6,'#dcebf2');g.addColorStop(1,'#eef0e8')}ctx.fillStyle=g}else{const g=ctx.createRadialGradient(W*.5,H*.42,10,W*.5,H*.5,Math.max(W,H)*.75);g.addColorStop(0,'#f4f2ed');g.addColorStop(.6,'#e4e1da');g.addColorStop(1,'#cfcbc2');ctx.fillStyle=g}ctx.fillRect(0,0,W,H);
 const woodShades=['#bc935e','#d6bd93','#927255','#614637','#795137','#9f9686'];
 let LY=0;const boxes=[],tiles=[],c=(kind==='stairs'?woodShades:shades)[a.color]||shades[0],box=(x,y,z,w,h,d,col,grain=false)=>{if(w>0&&h>0&&d>0)boxes.push({x,y,z,w,h,d,col,grain,ly:LY})};
 let w=a.width,h=a.height||.15,d=a.depth||.5;
 if(kind==='floor'){
  box(0,-.12,0,w,.12,d,'#9a9389');
  if(a.style===0){let rows=Math.ceil(d/.18);for(let j=0;j<rows;j++){let z=j*d/rows,seg=d/rows-.008;for(let i=-1;i<Math.ceil(w/1.2);i++){let x=i*1.2+(j%3)*.4,l=Math.max(0,x),r=Math.min(w,x+1.19);box(l,0,z,r-l,.035,seg,shade(c,.90+((i+j+9)%5)*.045))}}}
  else{box(0,0,0,w,.032,d,shade(c,.72));const unit=.17,L=4,limit=Math.ceil((w+d)/unit)+4;const clip=(poly,axis,bound,sign)=>{const result=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],insideA=sign*(a[axis]-bound)>=0,insideB=sign*(b[axis]-bound)>=0;if(insideA)result.push(a);if(insideA!==insideB){const t=(bound-a[axis])/(b[axis]-a[axis]);result.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])])}}return result};const rotate=(u,v)=>[(u-v)*Math.SQRT1_2,(u+v)*Math.SQRT1_2];for(let j=-limit;j<=limit;j++)for(let i=-limit;i<=limit;i++){const mod=((i+j)%(2*L)+2*L)%(2*L);if(mod!==0&&mod!==L)continue;const x=i*unit+.003,z=j*unit+.003,dx=(mod===0?L:1)*unit-.006,dz=(mod===0?1:L)*unit-.006;let poly=[[x,z],[x+dx,z],[x+dx,z+dz],[x,z+dz]].map(p=>rotate(...p));for(const [axis,bound,sign] of [[0,0,1],[0,w,-1],[1,0,1],[1,d,-1]]){if(poly.length)poly=clip(poly,axis,bound,sign)}if(poly.length>=3)tiles.push({p:poly.map(([x,z])=>[x,.036,z]),col:shade(c,.91+((i+j+limit*2)%5)*.035),layer:1})}}
  if(a.extras===0){LY=2;box(0,0,0,w,.09,.035,'#f0efeb');box(0,0,0,.035,.09,d,'#f0efeb');box(w-.035,0,0,.035,.09,d,'#f0efeb');box(0,0,d-.035,w,.09,.035,'#f0efeb');LY=0}h=.1;
 }else if(kind==='stairs'){h=a.steps*.18;d=a.steps*.26;box(-.1,-.08,0,w+.2,.08,d+.12,'#b4ada1');for(let i=0;i<a.steps;i++){let y=i*.18,z=(a.steps-1-i)*.26;const tread=shade(c,.97+(i%4)*.018);if(a.style===0){box(0,0,z,w,y+.13,.233,'#d8d5cc');box(0,y,z+.233,w,.14,.027,a.extras===1?'#f2f0eb':a.extras===2?'#292b2b':shade(c,.82),a.extras===0)}else{box(0,y+.105,z,w,.035,.26,'#dedbd5');for(let side of [0,w-.065])box(side,Math.max(0,y-.19),z,.065,Math.min(y+.105,.295),.26,'#d8d5cc')}box(-.012,y+.14,z,w+.024,.04,.28,tread,true);box(-.012,y+.115,z+.255,w+.024,.045,.025,shade(tread,.88),true)}}
 else if(kind==='canopy'){
  const dg=['#c9884d','#b06a35','#5b3a26'],al=['#3a3e41','#f1f1ed','#1e1f21'],isAlu=a.color>=3,fc=isAlu?al[a.color-3]:dg[a.color],wood=!isAlu,attached=a.style===1;
  d=a.depth;const hf=a.height,flat=a.roofshape===0,hb=hf+(flat?Math.max(.06,d*.02):Math.max(.22,d*.09)),sl=(hb-hf)/d,yz=z=>hb+.2-sl*z,top=z=>yz(z)+.14,pw=isAlu?.1:.13,GL='#a4c8d8';
  const sbeam=(x,bw,z0,z1,t,col,dy=0,al2)=>{const A=[x,yz(z0)+dy,z0],B=[x+bw,yz(z0)+dy,z0],C=[x+bw,yz(z1)+dy,z1],D=[x,yz(z1)+dy,z1],up=p=>[p[0],p[1]+t,p[2]];
   const quads=[[up(A),up(B),up(C),up(D),1.1],[A,B,C,D,.6],[A,up(A),up(D),D,.78],[B,up(B),up(C),C,.9],[A,B,up(B),up(A),.85],[D,C,up(C),up(D),.95]];
   for(const q of quads)tiles.push({p:q.slice(0,4),col:shade(col,q[4]),alpha:al2})};
  const tw=.6;for(let i=0;i*tw<w+.8;i++)for(let j=0;j*tw<d+(attached?.45:.85);j++){const x0=-.4+i*tw,z0=(attached?0:-.4)+j*tw;box(x0,-.05,z0,Math.min(tw,w+.4-x0)-.012,.05,Math.min(tw,d+.45-z0)-.012,(i+j)%2?'#a7a298':'#b8b3a8')}
  if(attached){const wh=hb+1.2;for(let r=0;r*.0825<wh;r++)box(-.9,r*.0825,-.3,w+1.8,.0775,.3,r%2?'#a65940':'#b7664b');const dw=Math.min(w*.62,3.4),dx=(w-dw)/2;tiles.push({p:[[dx,0,.02],[dx+dw,0,.02],[dx+dw,2.15,.02],[dx,2.15,.02]],col:'#3b5666',alpha:.9});box(dx,0,.03,.05,2.15,.03,'#14181b');box(dx+dw-.05,0,.03,.05,2.15,.03,'#14181b');box(dx,2.1,.03,dw,.05,.03,'#14181b');const cols=Math.max(2,Math.round(dw/1.1));for(let q=1;q<cols;q++)box(dx+dw*q/cols-.02,0,.03,.04,2.15,.03,'#14181b')}
  if(window.BG){const B=window.BG,bw=Math.min(B.w,w-.6),x0=B.side===1?pw:w-bw-pw,cl=B.col?'#26282a':'#c99a63',ln=B.col?'#17181a':'#a67a45';LY=1;
   box(x0,0,pw,bw,hf-.02,d-pw*2,cl);for(let y=.12;y<hf-.05;y+=.14)box(x0-.005,y,pw-.005,bw+.01,.012,d-pw*2+.01,ln);
   const dx=x0+bw/2-.45;box(dx,0,d-pw-.005,.9,2.0,.04,B.col?'#3a3d40':'#e0b27a');box(dx+.72,.95,d-pw+.03,.1,.04,.05,'#d8d8d8');box(dx-.04,0,d-pw-.01,.04,2.04,.05,'#14181b');box(dx+.9,0,d-pw-.01,.04,2.04,.05,'#14181b');box(dx-.04,2.0,d-pw-.01,.98,.05,.05,'#14181b');LY=0}
  const nx=Math.max(2,Math.ceil(w/3)+1);
  for(let i=0;i<nx;i++){const x=i*(w-pw)/(nx-1);box(x,0,d-pw,pw,hf,pw,fc,wood);box(x-.02,0,d-pw-.02,pw+.04,wood?.09:.045,pw+.04,'#2b2d2f');if(!attached){box(x,0,0,pw,hb,pw,fc,wood);box(x-.02,0,-.02,pw+.04,wood?.09:.045,pw+.04,'#2b2d2f')}}
  box(-.12,hf,d-pw-.03,w+.24,.2,pw+.06,shade(fc,.93),wood);
  if(attached)box(-.12,hb,0,w+.24,.2,.08,shade(fc,.93),wood);else box(-.12,hb,-.03,w+.24,.2,pw+.06,shade(fc,.93),wood);
  const diag=(P,Q,u,tw,col)=>{const dx=Q[0]-P[0],dy=Q[1]-P[1],L=Math.hypot(dx,dy),n=[-dy/L*tw/2,dx/L*tw/2,0],pt=(s,e,R)=>[R[0]+s*n[0]+e*u[0]/2,R[1]+s*n[1]+e*u[1]/2,R[2]+e*u[2]/2];
   for(const [s,e,f] of [[0,1,1],[0,-1,.82],[1,0,.72],[-1,0,.95]]){const A=s?pt(s,-1,P):pt(-1,e,P),B=s?pt(s,-1,Q):pt(-1,e,Q),C=s?pt(s,1,Q):pt(1,e,Q),D=s?pt(s,1,P):pt(1,e,P);tiles.push({p:[A,B,C,D],col:shade(col,f)})}};
  if(a.braces===0&&wood){const bl=.6;for(let i=0;i<nx;i++){const x=i*(w-pw)/(nx-1)+pw/2;for(const [zc,tp] of (attached?[[d-pw/2,hf]]:[[d-pw/2,hf],[pw/2,hb]]))for(const sg of [-1,1]){if(x+sg*bl<-.02||x+sg*bl>w+.02)continue;diag([x,tp-bl,zc],[x+sg*bl,tp,zc],[0,0,.07],.075,shade(fc,.97))}}}
  // zijkanten: open, lamellen, schuifdeuren of vast glas
  const infill=(type,ax,c0,a0,a1,hAt)=>{if(!type||a1<=a0)return;const len=a1-a0;
   if(type===4){let Hm=Infinity;for(let t=a0;t<=a1;t+=.05)Hm=Math.min(Hm,hAt(t));Hm=Math.min(Hm,hAt(a1));let y=0;while(y+.115<=Hm){ax==='x'?box(c0-.025,y,a0,.05,.108,len,y/.115%2<1&&((y/.115|0)%2)?'#26282a':'#1d1f21'):box(a0,y,c0-.025,len,.108,.05,(y/.115|0)%2?'#26282a':'#1d1f21');y+=.115}
    if(ax==='x')tiles.push({p:[[c0,y,a0],[c0,y,a1],[c0,hAt(a1),a1],[c0,hAt(a0),a0]],col:'#202224'});return}
   if(type===1){for(let t=a0;t<a1-.02;t+=.1){const H=hAt(t),col=shade(fc,.9+((t*10|0)%3)*.04);ax==='x'?box(c0-.02,0,t,.04,H,.07,col,wood):box(t,0,c0-.02,.07,H,.04,col,wood)}return}
   const np=Math.max(1,Math.round(len/(type===2?1:1.2)));
   for(let q=0;q<np;q++){const ta=a0+len*q/np,tb=a0+len*(q+1)/np,off=type===2&&q%2?.04:0,cc=c0+off,Ha=hAt(ta),Hb=hAt(tb);
    tiles.push({p:ax==='x'?[[cc,.06,ta],[cc,.06,tb],[cc,Hb-.05,tb],[cc,Ha-.05,ta]]:[[ta,.06,cc],[tb,.06,cc],[tb,Hb-.05,cc],[ta,Ha-.05,cc]],col:GL,alpha:.34});
    for(const t of [ta,tb]){const H=hAt(t);ax==='x'?box(cc-.03,0,t-.0225,.06,H,.045,fc):box(t-.0225,0,cc-.03,.045,H,.06,fc)}
    if(ax==='x'){box(cc-.03,0,ta,.06,.06,tb-ta,fc);sbeam(cc-.03,.06,ta,tb,.05,fc,-.25)}else{box(ta,0,cc-.03,tb-ta,.06,.06,fc);box(ta,Ha-.05,cc-.03,tb-ta,.05,.06,fc)}}
   if(type===2){const mid=ax==='x'?[c0-.045,0,a0]:[a0,0,c0-.045];if(ax==='x')sbeam(c0-.045,.09,a0,a1,.035,shade(fc,.7),-.27);else box(a0,hAt(a0)-.035,c0-.045,len,.035,.09,shade(fc,.7))}};
  const zs=attached?.0:pw,hs=z=>yz(z)-.2;
  infill(a.left,'x',pw/2,zs,d-pw,hs);infill(a.right,'x',w-pw/2,zs,d-pw,hs);
  infill(a.front,'z',d-pw/2,pw,w-pw,()=>hf);if(!attached)infill(a.back,'z',pw/2,pw,w-pw,()=>hb);
  // dakconstructie
  const z0=attached?.04:-.05,z1=d+.35,rs=isAlu?.9:.55,nr=Math.ceil(w/rs)+1,rw=isAlu?.055:.07;
  for(let i=0;i<nr;i++)sbeam(-.12+i*(w+.24-rw)/(nr-1),rw,z0,z1,.14,shade(fc,1));
  if(a.extras===1){const stp=isAlu?.2:.27;for(let z=.12;z<z1;z+=stp)box(-.2,top(z),z,w+.4,.04,isAlu?.1:.05,shade(fc,1.07),wood)}
  else if(a.extras===2){const n2=Math.ceil((w+.5)/.55);{const t0=tiles.length;for(let q=0;q<n2;q++)sbeam(-.25+q*.55,.54,z0,z1+.02,.02,GL,.14,.38);for(let i=t0;i<tiles.length;i++)tiles[i].layer=1}box(-.27,top(z1+.02)-.2,z1,w+.54,.26,.04,shade(fc,.95),wood)}
  else if(flat){const zb=attached?.04:-.2,zf=z1,fcol=shade(fc,.95);{const t0=tiles.length;const rc=isAlu?(a.color===4?['#e6e7e8','#d9dadb']:['#5a5f63','#50555a']):['#2d3033','#34383b'],n3=Math.ceil((w+.5)/.34);for(let q=0;q<n3;q++)sbeam(-.25+q*.34,.35,zb,zf,.05,rc[q%2],.14);for(let i=t0;i<tiles.length;i++)tiles[i].layer=1}box(-.28,top(zf)-.17,zf,w+.56,.3,.05,fcol,wood);if(!attached)box(-.28,top(zb)-.17,zb-.05,w+.56,.3,.05,fcol,wood);for(const x of [-.28,w+.23])sbeam(x,.05,zb,zf,.3,fcol,-.03)}
  else{const roofc=isAlu?(a.color===4?['#e6e7e8','#d9dadb']:['#5a5f63','#50555a']):['#3a3e42','#42464a'],n2=Math.ceil((w+.5)/.34);{const t0=tiles.length;for(let q=0;q<n2;q++)sbeam(-.25+q*.34,.35,z0,z1+.02,.05,roofc[q%2],.14);for(let i=t0;i<tiles.length;i++)tiles[i].layer=1}box(-.27,top(z1+.02)-.2,z1,w+.54,.26,.04,shade(fc,.95),wood)}
  h=hb+.4}
 else if(kind==='fence'){const fcol=['#c9ae52','#a45a3c','#b98550','#26282a'][a.color],conc=['#3d4144','#ecebe6','#1f2224'][a.post],dark='#4c5054',fh=a.height,hasPlate=a.style===0,full=a.style===2,y0=hasPlate?(a.plate===1?.64:.32):0,gate=a.extras>0,gcol=['#c9ae52','#a45a3c','#b98550','#26282a'][Math.max(0,a.extras-1)],A=a.width,B=a.depth,C=a.side;
  const segs=[],par=[A,B,C,a.len4];if(a.shape<=3){for(let k=0;k<=a.shape;k++)segs.push(['x',0,k*1.2,par[k],k===0])}else if(a.shape===4){segs.push(['x',0,0,A,true]);segs.push(['z',A,0,B,false])}else if(a.shape===5){segs.push(['x',0,0,A,true]);segs.push(['z',0,0,B,false]);segs.push(['z',A,0,C,false])}else if(a.shape===7){segs.push(['z',0,0,A,true]);segs.push(['x',0,0,B,false]);segs.push(['z',B+1.5,0,C,false])}else{segs.push(['x',0,0,A,true]);segs.push(['z',A/2,0,B,false])}
  const bx=(ax,o,len,y,z,hh,dp,col,g)=>ax==='x'?box(o,y,z,len,hh,dp,col,g):box(z,y,o,dp,hh,len,col,g);
  const draw=(ax,x0,z0,len,isA)=>{const o0=ax==='x'?x0:z0,cz=ax==='x'?z0:x0,hasGate=gate&&isA,gs=hasGate?Math.max(.05,Math.min((len-.1)/Math.max(1,Math.ceil(len/1.8))+.2,len-1.1)):0;
   const sl=x=>a.direction===0&&a.slope>0?a.drop*(a.slope===1?1-x/len:x/len):0;
   if(full){bx(ax,o0,len,0,cz+.02,fh,.05,'#a7a8a2');for(let y=.3;y<fh;y+=.3)bx(ax,o0,len,y,cz,.012,.07,'#85867f')}
   else{if(hasPlate){bx(ax,o0,len,0,cz-.005,y0,.06,conc,false);if(a.plate===1)bx(ax,o0,len,.31,cz-.008,.012,.066,shade(conc,.8),false);bx(ax,o0,len,y0-.012,cz-.012,.012,.074,shade(conc,.93),false)}
    if(a.direction===0){const NP=a.planks===1?23:21,npp=Math.max(2,Math.ceil(len/1.8)+1),pw0=.085;for(let q=0;q<npp-1;q++){const st=q*(len-.1)/(npp-1)+pw0,en=(q+1)*(len-.1)/(npp-1),W=en-st,p=W/NP;for(let k=0;k<NP;k++){const x=st+k*p,wp=Math.min(p*1.9,en-x);if(wp<.02)continue;if(hasGate&&x+wp>gs-.03&&x<gs+1.03)continue;const front=k%2===0,v=(k*7+q*13)%9,col=shade(fcol,.84+v*.022);bx(ax,o0+x,wp-.004,y0,front?cz-.002:cz+.034,fh-sl(x)-y0-(v%3)*.004,front?.036:.03,front?col:shade(col,.82),true)}}}
    else{let i=0;for(let y=y0;y<fh-.05;y+=.15,i++){const hh=Math.min(.14,fh-y),col=shade(fcol,.9+((i*7)%5)*.035);if(hasGate){bx(ax,o0,gs,y,cz,hh,.035,col,true);bx(ax,o0+gs+1,len-gs-1,y,cz,hh,.035,col,true)}else bx(ax,o0,len,y,cz,hh,.035,col,true)}}}
   if(hasGate&&!full){const gx=o0+gs,gw=1,tp=fh-.02,fr=shade(gcol,.72);bx(ax,gx,gw,.04,cz-.006,tp-.04,.04,shade(gcol,.98),true);bx(ax,gx,gw,.04,cz-.016,.07,.06,fr);bx(ax,gx,gw,tp-.07,cz-.016,.07,.06,fr);bx(ax,gx,.07,.04,cz-.016,tp-.04,.06,fr);bx(ax,gx+gw-.07,.07,.04,cz-.016,tp-.04,.06,fr);bx(ax,gx+.07,gw-.14,fh*.5,cz-.016,.05,.06,fr);{const hl=a.swing===0,hx=hl?gx:gx+gw-.05,kx=hl?gx+gw-.2:gx+.15;bx(ax,kx,.05,fh*.5-.1,cz-.03,.2,.03,'#d8d2c4');bx(ax,hx,.05,.25,cz-.03,.1,.04,'#1b1c1d');bx(ax,hx,.05,fh-.4,cz-.03,.1,.04,'#1b1c1d')}}
   const np=Math.max(2,Math.ceil(len/1.8)+1);for(let i=0;i<np;i++){const t=i*(len-.1)/(np-1);bx(ax,o0+t-(a.style===3?.03:0),(.085),0,cz-.045,(fh-sl(t)+.06),.15,a.style===1?shade(fcol,.7):conc,a.style===1);if(a.style!==1){bx(ax,o0+t+.0325,.02,0,cz-.049,fh-sl(t)+.04,.006,shade(conc,.68));bx(ax,o0+t+.0125,.012,0,cz-.047,fh-sl(t)+.05,.003,shade(conc,1.25))}{const pw=(.085),pd=.15,px=o0+t-(a.style===3?.03:0),capc=a.style===1?shade(fcol,.7):shade(conc,.85),lay=a.cap===1?[[1.2,.04],[.85,.04],[.55,.04],[.25,.04]]:a.cap===2?[[1,.035],[.82,.035],[.64,.035],[.46,.035],[.28,.035],[.12,.035]]:a.cap===3?[[1,.02],[.93,.02],[.8,.02],[.62,.02],[.38,.02]]:a.cap===0?[[1.25,.035]]:[];let yy=(fh-sl(t)+.06);for(const [f,hh] of lay){const ww=pw*f,dd=pd*f;bx(ax,px+(pw-ww)/2,ww,yy,cz-.045+(pd-dd)/2,hh,dd,capc);yy+=hh}}}
   if(a.cap===4)bx(ax,o0-.02,len+.04,fh+.06,cz-.025,.05,.11,a.style===1?shade(fcol,.7):shade(conc,.85));
   if(hasGate){bx(ax,o0+gs,1,0,cz-.03,fh*.97,.03,shade(fcol,.75),true);bx(ax,o0+gs,1,.15,cz-.045,.08,.02,'#2c2f31');bx(ax,o0+gs,1,fh*.97-.2,cz-.045,.08,.02,'#2c2f31');bx(ax,o0+gs+.9,.06,fh*.45,cz-.05,.1,.03,'#d2d3d4')}};
  let mx=0,mz=0;for(const [ax,x0,z0,len,isA] of segs){draw(ax,x0,z0,len,isA);mx=Math.max(mx,ax==='x'?x0+len:x0+.1);mz=Math.max(mz,ax==='z'?z0+len:z0+.1)}
  w=mx;d=mz+.1;h=fh;
  {const SC=window.__scene||new URLSearchParams(location.search).get('scene')||'row';
   if(SC!=='plain'){const night=!!window.__night,sb=(...q)=>{box(...q);boxes[boxes.length-1].sc=1},T=night?.62:1,tc=c=>night?shade(c,.62):c;
    const gr=night?'#35502f':'#9cc07a',trim=tc('#f2efe8'),glass=night?'#ffd98a':'#a9cfe2',zf=d+10.5;
    tiles.push({p:[[-30,-.014,-26],[w+30,-.014,-26],[w+30,-.014,zf+14],[-30,-.014,zf+14]],col:gr,layer:-4});
    tiles.push({p:[[-30,-.01,zf-.1],[w+9,-.01,zf-.1],[w+9,-.01,zf+2],[-30,-.01,zf+2]],col:night?'#8d8a84':'#d2cbbd',layer:-3.5});
    
    
    const fw=(x,y,ww,hh,hz,fr)=>{sb(x-.07,y-.07,hz-.02,ww+.14,hh+.14,.05,fr||trim);sb(x,y,hz,ww,hh,.07,glass);sb(x+ww/2-.02,y,hz,.04,hh,.08,fr||trim);sb(x-.1,y-.1,hz-.03,ww+.2,.05,.1,shade(fr||trim,.85))};
    const door=(x,hz,col)=>{sb(x-.06,0,hz-.02,1.02,2.15,.05,trim);sb(x,0,hz,.9,2.1,.08,tc(col));sb(x+.62,.9,hz-.02,.08,.08,.04,'#cfcfcf');sb(x-.1,2.1,hz-.2,1.1,.07,.3,tc('#e9e6df'))};
    const roofX=(x,wd,y0,hz,D,col,n=6)=>{const st=D/2/n;for(let q=0;q<n;q++)sb(x-.25,y0+q*.34,hz+q*st-.3*(q===0),wd+.5,.34,D-2*q*st+(q===0?.6:0),shade(col,1+q*.035))};
    const roofZ=(x,wd,y0,hz,D,col,n=6)=>{const st=wd/2/n;for(let q=0;q<n;q++)sb(x+q*st-.25*(q===0),y0+q*.34,hz-.3,wd-2*q*st+(q===0?.5:0),.34,D+.6,shade(col,1+q*.035))};
    const bush=(x,z,s)=>{sb(x,0,z,s,s*.7,s,night?'#2f4d2a':'#5f8f43');sb(x+s*.15,s*.7,z+s*.15,s*.7,s*.35,s*.7,night?'#35572f':'#6fa04e')};
    const tree=(x,z,s)=>{sb(x+s*.42,0,z+s*.42,s*.16,s*1.1,s*.16,'#6b4a33');sb(x,s*1.05,z,s,s*.55,s,night?'#2d4b29':'#4f8040');sb(x+s*.12,s*1.5,z+s*.12,s*.76,s*.5,s*.76,night?'#35572f':'#5e9549');sb(x+s*.25,s*1.9,z+s*.25,s*.5,s*.4,s*.5,night?'#3b6034':'#6aa653')};
    if(0){const z0=zf+2.2,x1=-25,x2=w+25,P=(a,b,c,e,col,l)=>tiles.push({p:[[a,-.006,c],[b,-.006,c],[b,-.006,e],[a,-.006,e]],col,layer:l});
     P(x1,x2,z0,z0+1.4,night?'#6c6a66':'#bdb9b0',-3.2);P(x1,x2,z0+1.4,z0+1.55,night?'#8a8883':'#e1ded6',-3.15);P(x1,x2,z0+1.55,z0+6.2,night?'#2d2f33':'#55585d',-3.2);
     for(let k=Math.floor(x1/3);k<x2/3;k++)P(k*3,k*3+1.6,z0+3.75,z0+3.85,night?'#9a9684':'#ece8d8',-3.1);
     for(let k=Math.floor(x1/.6);k<x2/.6;k++)P(k*.6,k*.6+.012,z0,z0+1.4,night?'#5a5853':'#a9a59b',-3.19);
     const lamp=x=>{sb(x,0,z0+.5,.1,4.2,.1,'#3a3d41');sb(x,4.1,z0+.4,.1,.1,.6,'#3a3d41');sb(x-.1,4.0,z0+.95,.3,.14,.3,night?'#fff2b8':'#d8d8d0')};
     lamp(w/2+5);lamp(w/2-9);
     const car=(x,col)=>{sb(x,.25,z0+4.6,4.2,.7,1.8,tc(col));sb(x+.9,.95,z0+4.7,2.2,.6,1.6,tc('#2c3138'));sb(x+.95,1.0,z0+4.65,2.1,.5,.05,glass);for(const a of [.6,3.0])for(const b of [4.55,6.1])sb(x+a,0,z0+b,.6,.45,.3,'#1b1c1d')};
     car(w/2-4.5,'#9a1f1f');car(w/2+5,'#cfd3d6');
     tree(w/2+11,z0+.2,1.3);tree(w/2-12,z0+.2,1.3)}
    const cx=w/2-8.5;
    {const fr='#2a2d31',gl=glass,tr=trim;
     const wz=(z,y,ww,hh,X)=>{sb(X-.04,y-.07,z-.07,.05,hh+.14,ww+.14,tr);sb(X,y,z,.07,hh,ww,gl);sb(X,y,z+ww/2-.02,.08,hh,.04,tr);sb(X-.1,y-.1,z-.1,.1,.05,ww+.2,shade(tr,.85))};
     const dz=(z,X,col)=>{sb(X-.04,0,z-.06,.05,2.15,1.02,tr);sb(X,0,z,.08,2.1,.9,tc(col))};
     if(SC==='modern'){const z0=-6,Z=11,Dp=8.5,wh=tc('#eeeae2'),dk=tc('#35383c');
      sb(-Dp,0,z0,Dp,2.8,Z,wh);sb(-Dp+.4,2.8,z0+1.4,Dp-.4,2.7,Z-1.4,dk);sb(-Dp-.2,5.5,z0+1.2,Dp+.5,.18,Z-1,tc('#cfcfcf'));sb(-2.6,2.8,z0,2.6+.6,.14,Z,tc('#d6d3cc'));
      wz(z0+.8,.35,4.2,2.2,0);wz(z0+5.6,.35,2.4,2.2,0);dz(z0+8.6,0,'#2d3236');wz(z0+9.2+0,3.3,1.2,1.8,0);
      wz(z0+2.2,3.3,2.2,1.8,-.4);wz(z0+5.2,3.3,3.0,1.8,-.4);
      sb(-2.4,2.8,z0-.5,.1,0,.1,wh)}
     else{const n=3,uw=5,z0=-n*uw/2-1,Dp=7,cols=['#d9d2c4','#8a6a52','#e9e6df'],tops=['#3a3d42','#e9e6df','#3a3d42'];
      for(let u=0;u<n;u++){const z=z0+u*uw,b=tc(cols[u]),tp=tc(tops[u]);
       sb(-Dp,0,z,Dp,2.9,uw-.03,b);sb(-Dp,2.9,z,Dp,3.2,uw-.03,tp);sb(-Dp-.15,6.1,z-.1,Dp+.3,.22,uw+.15,tc('#2b2d30'));
       sb(-2.2,2.9,z,2.2+.5,.12,uw-.03,tc('#d6d3cc'));
       wz(z+.4,.4,2.0,2.2,0);dz(z+uw-1.5,0,u%2?'#c9a14a':'#2d3236');wz(z+.5,3.4,1.5,2.0,0);wz(z+2.6,3.4,1.9,2.0,0)}}
     tiles.push({p:[[0,-.01,-9],[2.8,-.01,-9],[2.8,-.01,9],[0,-.01,9]],col:night?'#8d8a84':'#d2cbbd',layer:-3.5});
    }
    if(0){const n=2,uw=5.0,x0=cx-n*uw/2,D=6.5,hz=zf-D,fr='#2a2d31',wallc=['#d9d2c4','#8a6a52','#e9e6df','#6e7378','#cfc6b4'],topc=['#3a3d42','#e9e6df','#3a3d42','#d9d2c4','#3a3d42'];
     for(let u=0;u<n;u++){const x=x0+u*uw,b=tc(wallc[u]),tp=tc(topc[u]),HH=6.1;
      sb(x,0,hz,uw-.03,2.9,D,b);sb(x+(u%2?0:.0),2.9,hz,uw-.03,3.2,D,tp);
      sb(x-.1,6.1,hz-.15,uw+.17,.22,D+.3,tc('#2b2d30'));
      fw(x+.3,.4,2.0,2.2,zf,fr);door(x+uw-1.4,zf,u%2?'#c9a14a':'#2d3236');sb(x+uw-1.6,2.3,zf-.55,1.4,.1,.6,tc('#2b2d30'));
      fw(x+.5,3.4,1.6,2.0,zf,fr);fw(x+2.5,3.4,1.9,2.0,zf,fr);
      sb(x+.05,.02,zf-.02,uw-.13,.12,.05,tc('#7a746a'));
      }
     sb(x0+n*uw-.03,0,hz,.12,6.1,D,tc('#555'));
     for(let u=0;u<n;u+=2)sb(x0+u*uw+.8,6.3,hz+1.5,1.2,.05,1.2,'#2f3a40');
     }
    else if(0){const uw=5.6,x0=cx-uw,D=9,hz=zf-D;
     for(let u=0;u<2;u++){const x=x0+u*uw,b=tc(u?'#b9a58b':'#a4553a'),dl=u===0;sb(x,0,hz,uw,5.4,D,b);sb(x,2.55,zf-.03,uw,.06,.04,shade(b,.8));
      door(x+(dl?.6:uw-1.6),zf,u?'#2f4a6b':'#2f5d50');fw(x+(dl?2.1:.5),.95,1.6,1.3,zf);fw(x+.8,3.1,1.2,1.3,zf);fw(x+uw-2.0,3.1,1.2,1.3,zf);
      sb(dl?x-.8:x+uw,0,hz+1,.8,2.6,5,tc('#d9d4c8'));sb(dl?x-.85:x+uw-.05,2.6,hz+.95,.9,.1,5.1,tc('#555'))}
     roofZ(x0,2*uw,5.4,hz,D,night?'#3a2f2c':'#6b4a3c',8);sb(cx-.3,8.7,hz+D*.5,.6,1.1,.6,tc('#8a5a44'));
     bush(x0-1.6,zf+.3,1);bush(cx+2.2,zf+.3,.9);tree(x0-5,-9,1.8);tree(x0+2*uw+2,-9,1.6);}
    else if(0){const hw=9.5,x=cx-hw/2-1.2,D=8.5,hz=zf-D,wh=tc('#eeeae2'),dk=tc('#35383c'),fr='#2c2f33';
     sb(x,0,hz,hw,2.8,D,wh);sb(x+1.6,2.8,hz,hw-1.6,2.7,D-.4,dk);sb(x+.5,5.5,hz-.2,hw-.5+.35,.18,D+.2,tc('#cfcfcf'));
     sb(x-.2,2.8,zf-.35,hw*.45,.14,.55,tc('#d6d3cc'));
     fw(x+1.0,.35,3.4,2.2,zf,fr);fw(x+5.2,.35,2.2,2.2,zf,fr);door(x+hw-1.5,zf,'#2d3236');
     fw(x+2.2,3.3,1.7,1.8,zf-.0,fr);fw(x+4.6,3.3,2.8,1.8,zf-.4,fr);fw(x+8.0,3.3,1.2,1.8,zf-.4,fr);
     sb(x-3.2,0,hz+1,3.2,2.6,6.5,tc('#dcd8cf'));sb(x-3.4,2.6,hz+.8,3.6,.18,7,tc('#c4c4c4'));sb(x-3.0,.1,zf-.05,2.6,2.2,.08,tc('#4a4d52'));
     for(let k=0;k<7;k++)sb(x-2.9+k*.38,.1,zf-.07,.05,2.2,.03,tc('#3a3d41'));
     sb(x+hw-.2,5.68,hz+2,.9,.35,.9,tc('#2b2d30'));
     const sx=x-3.2,sw=hw+3.2;tiles.push({p:[[x-3.2,-.006,zf+.3],[x-.2,-.006,zf+.3],[x-.2,-.006,0],[x-3.2,-.006,0]],col:night?'#4a4a47':'#bdb8ae',layer:-3.2});
     bush(x+.3,zf+.25,.7);bush(x+4.2,zf+.25,.7);bush(x+hw+.7,zf+.5,1.0);tree(x+hw+2.4,-8,1.6);tree(x-6,-8,1.9);}
   }}
  {const m=.9,gy=-.01;tiles.push({p:[[-m,gy,-m],[w+m,gy,-m],[w+m,gy,d+m],[-m,gy,d+m]],col:'#8aa968',layer:-3});
   for(const [ax,x0,z0,len] of segs){const sx=fh*.45,sz=fh*.55,o0=ax==='x'?x0:z0,cz=ax==='x'?z0:x0;const P=(o,z)=>ax==='x'?[o,gy+.002,z]:[z,gy+.002,o];tiles.push({p:[P(o0,cz),P(o0+len,cz),P(o0+len+(ax==='x'?sx:0),cz+(ax==='x'?sz:sx*0)+(ax==='x'?0:sz)),P(o0+(ax==='x'?sx:0),cz+(ax==='x'?sz:0)+(ax==='x'?0:sz))],col:'#1d2a12',alpha:.28,layer:-2})}}
 }
 else if(kind==='timber'){const t=.025;box(0,0,0,w,h,t,shade(c,.75),true);box(0,0,0,t,h,d,c,true);box(w-t,0,0,t,h,d,c,true);for(let i=0;i<=a.shelves+1;i++)box(t,i*(h-t)/(a.shelves+1),t,w-2*t,t,d-t,c,true);}
 else if(kind==='cine'&&window.CW){const C=window.CW;d=a.depth+.2;const wc=C.wc||'#ece8df',wd=a.depth;
 box(0,-.08,0,w,.08,1.5,'#b9ad9b');box(0,0,0,w,h,.1,shade(wc,.9));
 const hasN=C.lay>=1&&C.lay<=5,sw=C.lay===5?Math.min(.5,w*.12):Math.min(.62,w*.17),lit='#ffe7b0',wood='#b98650';
 const left=C.lay===6?0:sw+.05,right=(C.lay===4||C.lay===6)?0:sw+.05;
 const bx=(C.lay===6?0:(hasN?left:0.05)),bw=w-bx-(C.lay===4||C.lay===6?.05:(hasN?right:.05));
 box(bx,0,.1,bw,h,wd,wc);box(bx,h-.04,.1,bw,.04,wd+.02,shade(wc,.85));
 const cx=bx+bw/2;
 // niches
 function niche(x,y,ww,hh){box(x,y,.1,ww,hh,wd+.03,wood);box(x+.04,y+.04,.1+.03,ww-.08,hh-.08,wd-.01,C.led?'#fff1c9':lit);box(x+.04,y+.04,.1,ww-.08,.03,wd+.03,'#8e5f30')}
 const gap=.08;
 if(C.lay>=1&&C.lay<=3){const n=C.lay===1?1:C.lay===2?2:3,nh=(h-.9-(n-1)*gap)/n;for(let i=0;i<n;i++){const y=.45+i*(nh+gap);niche(.05,y,sw,nh);niche(w-.05-sw,y,sw,nh)}}
 if(C.lay===4){const nh=(h-.9-2*gap)/3;for(let i=0;i<3;i++)niche(.05,.45+i*(nh+gap),sw,nh)}
 if(C.lay===5){box(.05,0,.1,sw,h,wd+.03,wood);box(.05+.04,.04,.13,sw-.08,h-.08,wd-.01,lit);box(w-.05-sw,0,.1,sw,h,wd+.03,wood);box(w-.05-sw+.04,.04,.13,sw-.08,h-.08,wd-.01,lit);for(let y of [h*.33,h*.66]){box(.05,y,.1,sw,.04,wd+.03,wood);box(w-.05-sw,y,.1,sw,.04,wd+.03,wood)}}
 if(C.lay===6){const pw=Math.min(1.1,w*.3);for(let i=0;i<3;i++){const y=.7+i*.6;box(.05,y,.1,pw,.045,wd+.05,wood);box(.05,y-.01,.1,pw,.01,wd+.05,'#8e5f30')}}
 // tv + haard
 LY=1;
 const tw=C.tvw,th=tw*.5625,yh=C.kast?.74:.14,hh=.4,hw=Math.min(C.hw,bw-.1),tx=cx-tw/2,ty=yh+hh+.2;
 if(C.led){box(tx-.05,ty-.05,.1+wd-.02,tw+.1,th+.1,.02,'#ffd98a');box(tx-.1,ty-.1,.1+wd-.03,tw+.2,th+.2,.01,'#ffeec4')}
 box(tx,ty,.1+wd,tw,th,.04,'#16191c');box(tx+.02,ty+.02,.1+wd+.04,tw-.04,th-.04,.01,'#2b343c');box(tx+tw*.08,ty+th*.55,.1+wd+.05,tw*.35,.01,.003,'#4c5c68');
 if(C.sb)box(tx,ty-.14,.1+wd,tw,.1,.03,'#0b0b0b');
 const hx=cx-hw/2;box(hx,yh,.1+wd,hw,hh,.07,'#151515');box(hx+.03,yh+.03,.1+wd+.07,hw-.06,hh-.06,.01,'#0a0a0a');
 LY=2;for(let i=0;i<13;i++){const fh=.1+((i*7)%5)*.035;box(hx+.07+i*(hw-.14)/13,yh+.05,.1+wd+.08,(hw-.14)/13*.7,fh,.01,i%2?'#f3ad48':'#d86531')}
 LY=1;if(C.kast){const kw=C.kw;box(cx-kw/2,.14,.1,kw,.5,wd+.08,'#7d7667');box(cx-kw/2,.62,.1,kw,.03,wd+.09,'#a39b88');box(cx-kw/2+.02,.16,.1+wd+.08,kw/2-.03,.46,.01,'#8e8777');box(cx+.01,.16,.1+wd+.08,kw/2-.03,.46,.01,'#8e8777');box(cx-kw/2,.1,.14,kw,.04,wd,'#222')}
 LY=0;
}
else if(kind==='cine'){d=a.depth+.2;box(0,-.08,0,w,.08,1.3,'#c2b7a8');box(0,0,0,w,h,.12,'#e3ded4');const niches=[1,3,4].includes(a.style),fire=a.style>=2;const cw=niches?w*.58:w*.85,x=(w-cw)/2;box(x,0,.12,cw,h,a.depth,c);const tw=cw*.85,th=Math.min(h*.38,tw*.56),tx=(w-tw)/2,ty=h*.49;box(tx,ty,.13+a.depth,tw,th,.035,'#1e242a');box(tx+.025,ty+.025,.17+a.depth,tw-.05,th-.05,.01,'#343e47');if(fire){box(x+cw*.12,h*.12,.13+a.depth,cw*.76,h*.15,.035,'#242424');for(let i=0;i<11;i++)box(x+cw*.15+i*cw*.06,h*.14,.18+a.depth,cw*.025,h*(.03+(i%3)*.015),.012,i%2?'#f3ad48':'#d86531')}if(niches){for(let side of [.04,w-x+.02]){let sw=Math.max(.05,x-.06);box(side,0,.12,sw,.12,a.depth,c);box(side,0,.12,.055,h,a.depth,c);box(side+sw-.055,0,.12,.055,h,a.depth,c);for(let y of [h*.32,h*.64,h-.08])box(side,y,.12,sw,.055,a.depth,a.style===4?'#d2ac66':c)}}}
 else{d=.2;box(0,-.08,0,w,.08,.7,'#bcb4a5');box(0,0,0,w,h,.1,'#3f3f3e');const vertical=kind==='panels'?a.style!==1:kind==='rabat'?a.direction===1:a.style%2===0;let step=kind==='panels'&&a.style===0?.07:.18;let count=Math.ceil((vertical?w:h)/step);LY=1;for(let i=0;i<count;i++){let span=(vertical?w:h)/count,gap=kind==='panels'&&a.style===0?.022:.009;const col=shade(c,.88+(i%4)*.045);if(vertical)box(i*span,0,.1,span-gap,h,.045,col);else box(0,i*span,.1,w,span-gap,.045,col);if(kind==='facade'&&a.style<2){if(vertical)box(i*span,0,.15,span*.24,h,.014,shade(col,.7));else box(0,i*span,.15,w,span*.24,.014,shade(col,.7))}}LY=0}
 const points=boxes.flatMap(b=>[[b.x,b.y,b.z],[b.x+b.w,b.y+b.h,b.z+b.d]]);const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),zs=points.map(p=>p[2]),center=[(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2,(Math.min(...zs)+Math.max(...zs))/2];
 const rot=([x,y,z])=>{x-=center[0];y-=center[1];z-=center[2];const xx=x*Math.cos(yaw)-z*Math.sin(yaw),zz=x*Math.sin(yaw)+z*Math.cos(yaw);return[xx,zz*Math.sin(pitch)-y*Math.cos(pitch),zz*Math.cos(pitch)+y*Math.sin(pitch)]};
 const faces=[];for(const b of boxes){const {x,y,z,w,h,d,col,grain,ly}=b;const p=[[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z],[x,y,z+d],[x+w,y,z+d],[x+w,y+h,z+d],[x,y+h,z+d]].map(rot);for(const [idx,f] of [[[0,1,2,3],.8],[[4,5,6,7],1],[[0,4,7,3],.69],[[1,5,6,2],.85],[[3,2,6,7],1.12],[[0,1,5,4],.6]]){const q=idx.map(i=>p[i]);faces.push({q,sc:b.sc,col:shade(col,f),layer:ly||0,grain:grain&&(f===1.12||f===1),depth:q.reduce((sum,v)=>sum+v[2],0)/4})}}
 for(const tile of tiles){const q=tile.p.map(rot);faces.push({q,col:tile.col,alpha:tile.alpha,layer:tile.layer||0,depth:q.reduce((sum,v)=>sum+v[2],0)/q.length})}
 let xmin=Infinity,xmax=-Infinity,ymin=Infinity,ymax=-Infinity;for(const face of faces){if(kind==='fence'&&face.layer<=-3)continue;for(const point of face.q){xmin=Math.min(xmin,point[0]);xmax=Math.max(xmax,point[0]);ymin=Math.min(ymin,point[1]);ymax=Math.max(ymax,point[1])}}const scale=Math.min((W-30)/(xmax-xmin||1),(H-58)/(ymax-ymin||1)),ox=W/2-(xmin+xmax)/2*scale,oy=(H-24)/2-(ymin+ymax)/2*scale;
 faces.sort((a,b)=>(a.layer||0)-(b.layer||0)||a.depth-b.depth);
 if(boxes.length){let gx0=Infinity,gx1=-Infinity,gz0=Infinity,gz1=-Infinity;for(const b of boxes){if(b.sc)continue;gx0=Math.min(gx0,b.x);gx1=Math.max(gx1,b.x+b.w);gz0=Math.min(gz0,b.z);gz1=Math.max(gz1,b.z+b.d)}
  const gq=(m,dx,dz)=>[[gx0-m+dx,0,gz0-m+dz],[gx1+m+dx,0,gz0-m+dz],[gx1+m+dx,0,gz1+m+dz],[gx0-m+dx,0,gz1+m+dz]].map(rot).map(p=>[ox+p[0]*scale,oy+p[1]*scale]);
  const path=(q,off)=>{ctx.beginPath();q.forEach((p,i)=>i?ctx.lineTo(p[0]+off,p[1]):ctx.moveTo(p[0]+off,p[1]));ctx.closePath()};
  if(kind!=='fence'){const q=gq(.18,0,0);path(q,0);const g=ctx.createLinearGradient(0,oy+ymin*scale,0,oy+ymax*scale);g.addColorStop(0,'#dad6cc');g.addColorStop(1,'#c9c4b8');ctx.fillStyle=g;ctx.fill()}
  ctx.save();const sh=Math.max(.12,(ymax-ymin)*.04);const q2=gq(.02,.35,.2);path(q2,-9999);ctx.shadowColor='rgba(20,16,10,.38)';ctx.shadowBlur=Math.max(10,scale*.22);ctx.shadowOffsetX=9999;ctx.shadowOffsetY=Math.max(3,scale*.06);ctx.fillStyle='#000';ctx.fill();ctx.restore()}
 for(const f of faces){ctx.beginPath();f.q.forEach((p,i)=>i?ctx.lineTo(ox+p[0]*scale,oy+p[1]*scale):ctx.moveTo(ox+p[0]*scale,oy+p[1]*scale));ctx.closePath();ctx.globalAlpha=f.alpha||1;if(f.grain){const g=ctx.createLinearGradient(ox+f.q[0][0]*scale,oy+f.q[0][1]*scale,ox+f.q[2][0]*scale,oy+f.q[2][1]*scale);g.addColorStop(0,shade(f.col,1.1));g.addColorStop(1,shade(f.col,.9));ctx.fillStyle=g}else ctx.fillStyle=f.col;ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=kind==='fence'&&f.grain?'#00000045':'#0000001a';ctx.lineWidth=kind==='fence'&&f.grain?.5:.35;ctx.stroke();if(f.grain){let [a,b,c,d]=f.q;if(Math.hypot(d[0]-a[0],d[1]-a[1])>Math.hypot(b[0]-a[0],b[1]-a[1])){[b,d]=[d,b]}ctx.save();ctx.clip();ctx.strokeStyle=shade(f.col,.86);ctx.globalAlpha=.55;ctx.lineWidth=.6;const nl=kind==='fence'?7:4;for(let j=1;j<=nl;j++){const t=(j+((j*37)%5)*.06-.2)/(nl+.4);ctx.beginPath();for(let k=0;k<=10;k++){const u=k/10,v=t+.006*Math.sin(k*.9+j*3.1),xx=(a[0]*(1-u)+b[0]*u)*(1-v)+(d[0]*(1-u)+c[0]*u)*v,yy=(a[1]*(1-u)+b[1]*u)*(1-v)+(d[1]*(1-u)+c[1]*u)*v;k?ctx.lineTo(ox+xx*scale,oy+yy*scale):ctx.moveTo(ox+xx*scale,oy+yy*scale)}ctx.stroke()}{const e1=Math.hypot(b[0]-a[0],b[1]-a[1])*scale,e2=Math.hypot(d[0]-a[0],d[1]-a[1])*scale,hh=Math.abs(Math.sin(a[0]*12.9898+a[1]*78.233+(c[0]-a[0])*3.7))*43758.5453%1;if(Math.min(e1,e2)>5&&hh<.28){const u=.25+.5*((hh*97)%1),v=.2+.6*((hh*53)%1),xx=(a[0]*(1-u)+b[0]*u)*(1-v)+(d[0]*(1-u)+c[0]*u)*v,yy=(a[1]*(1-u)+b[1]*u)*(1-v)+(d[1]*(1-u)+c[1]*u)*v,r=Math.min(e1,e2)*.16;ctx.globalAlpha=.8;ctx.fillStyle=shade(f.col,.58);ctx.beginPath();ctx.ellipse(ox+xx*scale,oy+yy*scale,r*.7,r*1.15,0,0,6.283);ctx.fill();ctx.strokeStyle=shade(f.col,.72);ctx.lineWidth=.7;ctx.beginPath();ctx.ellipse(ox+xx*scale,oy+yy*scale,r*1.1,r*1.7,0,0,6.283);ctx.stroke()}}ctx.restore()}}
 {const t=projects[kind].name+' · '+quoteState().qty.toLocaleString('nl-NL')+' '+quoteState().unit;ctx.font='bold 13px Arial';const tw=ctx.measureText(t).width+22;ctx.fillStyle='rgba(23,20,15,.78)';ctx.beginPath();ctx.roundRect?ctx.roundRect(12,H-38,tw,26,13):ctx.rect(12,H-38,tw,26);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(t,23,H-21)}
}
for(const [key,p] of Object.entries(projects)){const b=document.createElement('button');b.className='choice';b.dataset.key=key;b.innerHTML='<img src="assets/'+p.image+'.webp" alt=""><span>'+p.name+'</span>';b.onclick=()=>setProject(key);$('choices').append(b)}
$('left').onclick=()=>{yaw-=.35;draw()};$('right').onclick=()=>{yaw+=.35;draw()};$('reset').onclick=()=>{yaw=kind==='fence'?.75:-.55;pitch=kind==='fence'?.8:.55;draw()};canvas.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId)};canvas.onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-drag.x)*.012;pitch=Math.max(.12,Math.min(1.45,pitch+(e.clientY-drag.y)*.006));drag={x:e.clientX,y:e.clientY};draw()};canvas.onpointerup=canvas.onpointercancel=()=>drag=null;
$('save').onclick=()=>{const link=document.createElement('a');link.download='ASK-'+kind+'-3D.png';link.href=canvas.toDataURL('image/png');link.click()};$('quote').onclick=()=>{location.href='diensten.html'};setProject(kind);window.__ready=true;
{let stop=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),base=yaw,t0=0;const halt=()=>{stop=true};['pointerdown','wheel','touchstart'].forEach(ev=>canvas.addEventListener(ev,halt,{passive:true}));['left','right','reset'].forEach(i=>{const e=$(i);e&&e.addEventListener('click',halt)});const tick=ts=>{if(stop)return;t0=t0||ts;const e=(ts-t0)/1000;if(e>9){return}yaw=base+Math.sin(e*.9)*.32*Math.max(0,1-e/9);draw();requestAnimationFrame(tick)};setTimeout(()=>requestAnimationFrame(tick),600)}
new ResizeObserver(draw).observe(canvas);
if(new URLSearchParams(location.search).get('embed')==='1'&&window.parent!==window){
 if(new URLSearchParams(location.search).get('locked')==='1')$('choices').style.display='none';
 const style=document.createElement('style');style.textContent='header{display:none}main.wrap{width:100%;padding:0}main>h1,main>.badge,main>p:first-of-type{display:none}.choices{margin-top:0}';document.head.append(style);
 $('quote').textContent='Voeg dit 3D-ontwerp toe aan offerte';$('quote').onclick=()=>parent.postMessage({aksEvent:'add-project',project:quoteState()},location.origin);
 const resize=()=>parent.postMessage({aksEvent:'resize',height:Math.ceil(document.querySelector('main').getBoundingClientRect().height)+4},location.origin);new ResizeObserver(resize).observe(document.querySelector('main'));resize();
}

{const pr=new URLSearchParams(location.search).get('preset');if(pr!==null)applyPreset(Number(pr))}

{const P=new URLSearchParams(location.search);if(P.get('view')==='only'){const st=document.createElement('style');st.textContent='.choices,.presets,.stats,.actions,.hint,.color-note,main>.layout>section:first-child,.panel h2,.color-note{display:none!important}.layout{grid-template-columns:1fr!important}.panel{padding:0!important;border:0!important;background:transparent!important}canvas{height:340px!important}.toolbar{margin:8px 0 0;flex-wrap:nowrap!important}.toolbar button{flex:1;padding:8px 4px!important;font-size:13px!important}.panel{padding:6px!important}body{background:#fff}';document.head.append(st);
 window.setView=function(o){for(const k of Object.keys(o)){if(k==='cw'||k==='bg'||o[k]===undefined)continue;const el=$(k);if(el)el.value=String(o[k])}if(o.cw)window.CW=o.cw;if('bg' in o)window.BG=o.bg||null;update()};
 window.addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.aksEvent==='cine-view')window.setView(e.data.v)});
 const o={};for(const k of ['width','height','depth','style','color','extras','roofshape','braces','left','right','front','back','steps','remove','direction','planks','post','plate','cap','shape','side','len4','slope','drop','color','extras','swing'])if(P.has(k))o[k]=P.get(k);if(P.get('cw')){try{o.cw=JSON.parse(P.get('cw'))}catch(e){}}window.setView(o);}}

addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.aksEvent==='scene'){if(e.data.v!=null)window.__scene=e.data.v;if(e.data.n!=null)window.__night=!!e.data.n;try{draw()}catch(x){}}});
