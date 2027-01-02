/* «تلقاه»: ما تشترك فيه صفحات الزبون والتاجر والإدارة */
var MJ=(function(){
var API='https://shoogp.app.n8n.cloud/webhook/mawjood-66d7a7ca1abe';
var LOGO='<svg class="logo" viewBox="-15 -750 2015 860" role="img" aria-label="تلقاه"><path fill-rule="evenodd" fill="currentColor" d="M782.0 -252.0Q782.0 -206.0 798.5 -188.5Q815.0 -171.0 846.0 -171.0H872.0Q894.0 -171.0 912.0 -172.0Q922.6 -172.6 932.4 -173.5Q920.9 -187.0 909.5 -211.0Q892.0 -248.0 892.0 -294.0Q892.0 -356.0 920.0 -403.5Q948.0 -451.0 995.5 -478.5Q1043.0 -506.0 1102.0 -506.0Q1161.0 -506.0 1208.5 -478.5Q1256.0 -451.0 1284.0 -403.0Q1312.0 -355.0 1312.0 -294.0Q1312.0 -259.0 1302.5 -232.5Q1293.0 -206.0 1281.5 -189.0Q1276.3 -181.2 1271.9 -175.4Q1276.7 -174.7 1282.0 -174.0Q1306.0 -171.0 1340.0 -171.0H1365.0Q1389.0 -171.0 1403.0 -179.0Q1417.0 -187.0 1422.5 -205.0Q1428.0 -223.0 1428.0 -252.0L1426.0 -670.0Q1438.0 -672.0 1460.0 -675.0Q1482.0 -678.0 1506.0 -678.0Q1596.0 -678.0 1596.0 -607.0L1593.0 -252.0Q1593.0 -222.0 1600.0 -204.0Q1607.0 -186.0 1621.5 -178.5Q1636.0 -171.0 1657.0 -171.0H1681.0Q1701.0 -171.0 1723.0 -174.5Q1745.0 -178.0 1763.5 -184.0Q1782.0 -190.0 1789.0 -196.0Q1792.0 -220.0 1787.0 -260.0Q1782.0 -300.0 1773.5 -344.5Q1765.0 -389.0 1757.0 -424.0Q1769.0 -432.0 1791.0 -440.5Q1813.0 -449.0 1837.0 -449.0Q1877.0 -449.0 1900.0 -430.0Q1923.0 -411.0 1935.0 -357.0Q1940.0 -337.0 1942.5 -313.0Q1945.0 -289.0 1946.0 -267.0Q1947.0 -245.0 1947.0 -229.0Q1947.0 -164.0 1930.5 -120.0Q1914.0 -76.0 1867.0 -46.0Q1836.0 -27.0 1785.5 -13.5Q1735.0 0.0 1685.0 0.0H1657.0V-0.0Q1604.6 -0.7 1569.0 -19.0Q1532.0 -38.0 1513.5 -68.5Q1511.7 -71.5 1510.0 -74.5Q1508.6 -71.7 1507.0 -69.0Q1489.0 -38.0 1455.5 -19.0Q1422.0 0.0 1376.0 0.0H1336.0Q1261.0 0.0 1190.5 -19.5Q1140.4 -33.4 1104.7 -54.0Q1087.3 -43.0 1065.5 -34.0Q1027.0 -18.0 977.5 -9.0Q928.0 0.0 868.0 0.0H818.0Q759.0 0.0 713.5 -21.5Q668.0 -43.0 642.5 -88.5Q617.0 -134.0 616.0 -205.0L614.0 -670.0Q626.0 -672.0 648.5 -675.0Q671.0 -678.0 695.0 -678.0Q738.0 -678.0 761.0 -660.0Q784.0 -642.0 784.0 -607.0L782.0 -252.0ZM1141.5 -231.0Q1161.0 -251.0 1161.0 -284.0Q1161.0 -311.0 1144.5 -330.0Q1128.0 -349.0 1102.0 -349.0Q1077.0 -349.0 1060.0 -329.5Q1043.0 -310.0 1043.0 -283.0Q1043.0 -250.0 1062.5 -230.5Q1082.0 -211.0 1102.0 -201.0Q1122.0 -211.0 1141.5 -231.0Z"></path><path fill-rule="evenodd" fill="currentColor" d="M1133.5 -597.5Q1113.0 -618.0 1113.0 -653.0Q1113.0 -688.0 1133.5 -708.5Q1154.0 -729.0 1189.0 -729.0Q1224.0 -729.0 1244.5 -708.5Q1265.0 -688.0 1265.0 -653.0Q1265.0 -618.0 1244.5 -597.5Q1224.0 -577.0 1189.0 -577.0Q1154.0 -577.0 1133.5 -597.5Z"></path><path fill-rule="evenodd" fill="currentColor" d="M1855.5 -539.5Q1835.0 -560.0 1835.0 -595.0Q1835.0 -630.0 1855.5 -650.5Q1876.0 -671.0 1911.0 -671.0Q1946.0 -671.0 1966.5 -650.5Q1987.0 -630.0 1987.0 -595.0Q1987.0 -560.0 1966.5 -539.5Q1946.0 -519.0 1911.0 -519.0Q1876.0 -519.0 1855.5 -539.5Z"></path><path fill-rule="evenodd" fill="currentColor" d="M960.0 -596.5Q939.0 -617.0 939.0 -652.0Q939.0 -687.0 960.0 -707.5Q981.0 -728.0 1015.0 -728.0Q1050.0 -728.0 1070.5 -707.5Q1091.0 -687.0 1091.0 -652.0Q1091.0 -617.0 1070.5 -596.5Q1050.0 -576.0 1015.0 -576.0Q981.0 -576.0 960.0 -596.5Z"></path><path fill-rule="evenodd" fill="currentColor" d="M1682.0 -538.5Q1661.0 -559.0 1661.0 -594.0Q1661.0 -629.0 1682.0 -649.5Q1703.0 -670.0 1737.0 -670.0Q1772.0 -670.0 1792.5 -649.5Q1813.0 -629.0 1813.0 -594.0Q1813.0 -559.0 1792.5 -538.5Q1772.0 -518.0 1737.0 -518.0Q1703.0 -518.0 1682.0 -538.5Z"></path><g transform="translate(270,-385)"><g transform="scale(2.0370)"><path fill-rule="evenodd" fill="#E5B53C" d="M-109.8 78.5A135 135 0 1 1 109.8 78.5L13.5 218.7Q0 232.2 -13.5 218.7Z"></path></g><g transform="scale(0.6464) translate(-278.5,265)"><path fill-rule="evenodd" fill="currentColor" d="M150.5 -20.5Q96.0 -48.0 66.5 -100.0Q37.0 -152.0 37.0 -224.0Q37.0 -289.0 58.0 -339.5Q79.0 -390.0 114.0 -425.5Q149.0 -461.0 192.0 -482.5Q235.0 -504.0 278.0 -512.0Q322.0 -504.0 364.5 -482.5Q407.0 -461.0 442.5 -425.5Q478.0 -390.0 499.0 -340.0Q520.0 -290.0 520.0 -225.0Q520.0 -153.0 490.5 -101.0Q461.0 -49.0 407.0 -21.0Q353.0 7.0 278.0 7.0Q205.0 7.0 150.5 -20.5ZM343.0 -177.5Q367.0 -197.0 367.0 -238.0Q367.0 -284.0 341.0 -312.0Q315.0 -340.0 278.0 -347.0Q242.0 -340.0 216.0 -312.0Q190.0 -284.0 190.0 -238.0Q190.0 -197.0 214.0 -177.5Q238.0 -158.0 278.0 -158.0Q319.0 -158.0 343.0 -177.5Z"></path></g></g></svg>';
/* النوع: الاسم، كلمات البحث، الرسم، المقاسات، وحدة المقاس، مثال */
var CATS={
sandal:{n:'نعال',kw:'نعال نعل حذاء احذيه صندل جلد رجالي',art:'sandalBrown',z:'38 39 40 41 42 43 44 45 46',ex:'نعال جلد طبيعي، بني'},
kumma:{n:'كمة',kw:'كمه كميم كمام كوفيه قبعه طاقيه عمانيه',art:'kummaHand',z:'53 54 55 56 57 58 59 60 61',u:'سم',ex:'كمة خياطة يد'},
massar:{n:'مصر',kw:'مصر مصار مصرة عمامه شال ترمه باشمينا',art:'massarFine',z:'',ex:'مصر باشمينا'},
dishdasha:{n:'دشداشة',kw:'دشداشه دشاديش ثوب ثياب كندوره',art:'dishdasha',z:'S M L XL XXL 50 52 54 56 58 60 62',ex:'دشداشة بيضاء جاهزة'},
wizar:{n:'وزار',kw:'وزار اوزره وزره ازار ازاره',art:'wizar',z:'',ex:'وزار قطن أبيض'},
vest:{n:'فانيلة',kw:'فانيله فانيلات فنيله داخليه ملابس',art:'vest',z:'S M L XL XXL',ex:'فانيلة قطن'},
stick:{n:'عصا',kw:'عصا عصاه عصي خيزران باكوره',art:'stick',z:'',ex:'عصا خيزران'},
khanjar:{n:'خنجر',kw:'خنجر خناجر حزام سعيدي',art:'khanjar',z:'',ex:'خنجر سعيدي'},
wallet:{n:'محفظة',kw:'محفظه محافظ بوك جلد',art:'wallet',z:'',ex:'محفظة جلد'},
perfume:{n:'عطر وبخور',kw:'عطر عطور بخور وبخور دهن عود لبان',art:'perfume',z:'',ex:'عطر عود'},
care:{n:'العناية والصابون',kw:'عنايه والصابون بالبشره بشره تجميل مستحضرات',art:'care',z:'',ex:'صابونة بالصبار'},
watch:{n:'ساعة',kw:'ساعه ساعات يد رجالي',art:'watch',z:'',ex:'ساعة يد رجالية'},
other:{n:'غير ذلك',kw:'',art:'box',z:'',ex:'اسم السلعة'}};
var AREAS={'بركاء':[23.6775,57.8868],'المصنعة':[23.7590,57.6290]};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function post(b){return fetch(API+'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.json()}).catch(function(){return {ok:false,err:'تعذّر الاتصال. تأكد من الإنترنت ثم حاول مرة أخرى.',net:true}})}
function photo(f){return API+'/img?f='+encodeURIComponent(f)}
function get(k){try{return localStorage.getItem(k)||''}catch(e){return ''}}
function put(k,v){try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}}
/* المفتاح يأتي بعد # فلا يصل أي خادم، ثم يُحفظ في الجهاز ويُخفى من العنوان */
function key(name){var m=location.hash.match(/k=([0-9a-f]{48})/);if(m){put(name,m[1]);history.replaceState(null,'',location.pathname);return m[1]}return get(name)}
function hr(h){var H=Math.floor(h),m=Math.round((h-H)*60),t=H%12||12;return t+(m?':'+(m<10?'0':'')+m:'')+(h<12?' صباحاً':h<16?' ظهراً':h<24?' مساءً':' منتصف الليل')}
/* الدوام: قائمة فترات لكل يوم، أو {w: باقي الأيام، f: الجمعة أو same} */
function per(h,day){return Array.isArray(h)?h:(day==5&&h.f!='same'?h.f:h.w)||[]}
function open(h){var d=new Date(Date.now()+144e5),n=d.getUTCHours()+d.getUTCMinutes()/60,w=d.getUTCDay(),p=per(h,w),i;
  for(i=0;i<p.length;i++)if(n>=p[i][0]&&n<p[i][1])return {o:1,t:'مفتوح حتى '+hr(p[i][1])};
  for(i=0;i<p.length;i++)if(n<p[i][0])return {o:0,t:'مغلق، يفتح '+hr(p[i][0])};
  for(i=1;i<8;i++){p=per(h,(w+i)%7);if(p.length)return {o:0,t:'مغلق، يفتح '+(i==1?'غداً ':i==2?'بعد غد ':'')+hr(p[0][0])}}
  return {o:0,t:'مغلق'}}
function days(ts){var z=function(t){return Math.floor((t+144e5)/864e5)};return Math.max(0,z(Date.now())-z(ts))}
function ago(d){return d==0?'اليوم':d==1?'أمس':d==2?'قبل يومين':d<11?'قبل '+d+' أيام':'قبل '+d+' يوماً'}
function num(n,one,two,few,many){return n==1?one:n==2?two:n>2&&n<11?n+' '+few:n+' '+many}
function wa(phone,text){return 'https://wa.me/'+(phone?'968'+phone:'')+'?text='+encodeURIComponent(text)}
function copy(t){return navigator.clipboard?navigator.clipboard.writeText(t):new Promise(function(ok,no){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy')?ok():no();a.remove()})}
var tt;function toast(m){var t=document.getElementById('toast');t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(function(){t.hidden=true},3800)}
var DELIV={no:'لا يوجد',area:'داخل الولاية',oman:'لكل عُمان'};
function km(a,b){var r=Math.PI/180,x=Math.pow(Math.sin((a[0]-b[0])*r/2),2)+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.pow(Math.sin((a[1]-b[1])*r/2),2);return 12742*Math.asin(Math.sqrt(x))}
/* الولاية الأقرب إلى النقطة، بحسب البعد عن وسط كل ولاية */
function nearest(p){return Object.keys(AREAS).sort(function(a,b){return km(p,AREAS[a])-km(p,AREAS[b])})[0]}
return {DELIV:DELIV,km:km,nearest:nearest,API:API,LOGO:LOGO,CATS:CATS,AREAS:AREAS,esc:esc,post:post,photo:photo,get:get,put:put,key:key,hr:hr,per:per,open:open,days:days,ago:ago,num:num,wa:wa,copy:copy,toast:toast}})();
