/* رسومات السلع: تظهر للسلعة التي لم يصوّرها التاجر بعد */
MJ.art=(function(){
var G='#4A4F55',L='#C3C9CE',A='#E5B53C',W='#fff';
/* رسومات السلع: مؤقتة حتى تأتي صور المحلات */
function sandal(c,s){var one='<path d="M35 10c10 0 15 9 14 22-1 10-4 17-3 27 1 13 0 30-12 30S22 78 23 62c1-12-3-20-3-31 0-13 6-21 15-21z" fill="'+c+'"/><path d="M35 15c7 0 10 7 9 17-1 10-4 17-3 27 1 12 0 25-7 25s-7-10-6-22c1-12-3-20-3-31 0-10 4-16 10-16z" fill="'+s+'"/><path d="M19 46c8-9 20-10 29-3l-1 11c-8-5-18-4-26 2z" fill="'+c+'"/><path d="M33 20c-3 9-2 18 2 24M35 42c5-4 8-9 10-15" stroke="'+c+'" stroke-width="5" fill="none" stroke-linecap="round"/>';
  return '<g transform="rotate(-8 34 50)">'+one+'</g><g transform="translate(100 0) scale(-1 1) rotate(-8 34 50)">'+one+'</g>'}
function kumma(a,b){var d='',x;for(x=0;x<6;x++)d+='<path d="M'+(20+x*10)+' 62l5-9 5 9-5 9z" fill="'+(x%2?b:a)+'"/>';for(x=0;x<5;x++)d+='<circle cx="'+(33.2+x*8.400)+'" cy="28" r="2.200" fill="'+(x%2?a:b)+'"/>';
  return '<path d="M17 38c0-13 15-21 33-21s33 8 33 21v37c0 7-15 12-33 12s-33-5-33-12z" fill="#fff" stroke="'+L+'" stroke-width="2.500"/><path d="M17 40c3 7 16 11 33 11s30-4 33-11" fill="none" stroke="'+L+'" stroke-width="2.500"/>'+d+'<path d="M17.500 73c5 6 17 9 32.500 9s27.500-3 32.500-9" fill="none" stroke="'+a+'" stroke-width="3" stroke-dasharray="4 3"/>'}
function massar(c,a,b){var s='stroke="#22262A" stroke-opacity=".28" stroke-width="1.800"';
  return '<path d="M66 60c10 4 16 14 17 28l-9-3-5 5-6-6c0-9-3-16-8-20z" fill="'+c+'" '+s+'/><path d="M70 83l4-3 4 3" stroke="'+a+'" stroke-width="2.500" fill="none"/><path d="M24 44c2-18 13-28 27-28s25 10 27 28z" fill="'+b+'" '+s+'/><path d="M13 58c-2-14 12-27 34-34 14-4 27 2 33 12 5 9 3 17-4 24-16 10-44 14-57 8-4-2-6-6-6-10z" fill="'+c+'" '+s+'/><path d="M15 54c14 2 42-8 58-27M17 65c20 2 48-6 64-23" fill="none" '+s+'/><path d="M19 47c14-2 34-11 46-22M14 60c20 4 50-5 68-24" stroke="'+a+'" stroke-width="3" fill="none" stroke-dasharray="6 4"/><path d="M30 55c-3 3-3 7 0 8 4 0 5-4 3-8zM46 51c-3 3-3 7 0 8 4 0 5-4 3-8zM61 43c-3 3-3 7 0 8 4 0 5-4 3-8z" fill="'+a+'"/>'}
var ART={
sandalBrown:sandal('#7A4A2A','#B9814F'),sandalBlack:sandal('#25282C','#5C6269'),sandalSoft:sandal('#4A4F55','#AEB5BB'),
kummaHand:kumma('#1F6F6B','#C08A1E'),kummaPlain:kumma('#7C8790','#B9C0C6'),
massarFine:massar('#7B2F3A','#E5B53C','#F4E3C0'),massarCotton:massar('#3F6076','#DDE6EC','#E5B53C'),
wizar:'<path d="M18 24h64v54H18z" fill="#fff" stroke="'+L+'" stroke-width="2.500"/><path d="M18 36h64M18 48h64" stroke="'+L+'" stroke-width="2"/><path d="M18 60h64v8H18z" fill="#2F5D50"/><path d="M18 72h64" stroke="'+A+'" stroke-width="3"/><path d="M50 24v54" stroke="'+L+'" stroke-width="1.500"/>',
stick:'<path d="M22 88L66 28c5-8 16-6 17 2 1 6-4 10-9 8" stroke="#9A6A35" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M31 69l7 5M42 54l7 5M53 39l7 5" stroke="#5E3D1B" stroke-width="2.500"/><path d="M22 88l4-6" stroke="'+G+'" stroke-width="7" stroke-linecap="round"/>',
wallet:'<rect x="14" y="28" width="72" height="48" rx="7" fill="#6B4226"/><path d="M14 40h72" stroke="#8D5B38" stroke-width="3"/><rect x="60" y="46" width="26" height="16" rx="5" fill="#8D5B38"/><circle cx="68" cy="54" r="3" fill="'+A+'"/><path d="M20 70h60" stroke="#8D5B38" stroke-width="2" stroke-dasharray="4 3"/>',
vest:'<path d="M32 12c1 14 8 22 18 22s17-8 18-22h8c0 16 3 24 10 30v46H14V42c7-6 10-14 10-30z" fill="#fff" stroke="'+L+'" stroke-width="2.500" stroke-linejoin="round"/><path d="M14 82h72" stroke="'+L+'" stroke-width="2"/>'};

ART.dishdasha='<path d="M38 12h24l20 12-7 18-9-4 4 50H30l4-50-9 4-7-18z" fill="#fff" stroke="'+L+'" stroke-width="2.500" stroke-linejoin="round"/><path d="M50 14v26" stroke="'+L+'" stroke-width="2"/><path d="M50 40v9M48 49h4l1 6h-6z" stroke="'+A+'" stroke-width="2.500" fill="'+A+'"/><path d="M42 12c2 5 14 5 16 0" fill="none" stroke="'+L+'" stroke-width="2.500"/>';
ART.khanjar='<path d="M34 14h32l-6 12 5 14H35l5-14z" fill="#5E3D1B"/><path d="M34 14h32l-2 5H36zM36 35h28l2 6H34z" fill="'+L+'"/><path d="M34 42h32c1 14-3 22-12 28-8 5-14 8-22 20-8-5-9-12-4-19 7-9 7-18 6-29z" fill="#9AA3AB"/><path d="M35 50h30M34 58h27" stroke="'+A+'" stroke-width="3"/>';
ART.perfume='<rect x="28" y="40" width="44" height="46" rx="8" fill="#E9C97A"/><rect x="34" y="56" width="32" height="18" rx="3" fill="#fff"/><path d="M42 30h16v10H42z" fill="'+G+'"/><rect x="38" y="16" width="24" height="15" rx="4" fill="'+A+'"/><path d="M28 50v-2a8 8 0 0 1 8-8h28a8 8 0 0 1 8 8v2z" fill="#F4E3C0"/>';
ART.watch='<path d="M38 12h24l3 22H35zM35 66h30l-3 22H38z" fill="#6B4226"/><circle cx="50" cy="50" r="24" fill="'+L+'"/><circle cx="50" cy="50" r="18" fill="#fff"/><path d="M50 38v12l8 5" stroke="'+G+'" stroke-width="3.500" fill="none" stroke-linecap="round"/><circle cx="76" cy="50" r="3" fill="'+G+'"/>';
ART.box='<path d="M50 14l34 16v40L50 88 16 70V30z" fill="#E6D3A8"/><path d="M16 30l34 17 34-17M50 47v41" stroke="#B9935A" stroke-width="2.500" fill="none"/><path d="M33 22l34 17v12" stroke="#B9935A" stroke-width="2.500" fill="none"/>';
function art(k){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+(ART[k]||ART.box)+'</svg>'}
return art})();
