'use strict';
/* رسومات حارة جنى: كل الرسم أصلي بالكود */
var r=function(x,y,w,h,q,f,e){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+q+'" fill="'+f+'" '+(e||'')+'/>'},c=function(x,y,q,f,e){return'<circle cx="'+x+'" cy="'+y+'" r="'+q+'" fill="'+f+'" '+(e||'')+'/>'},el_=function(x,y,a,b,f,e){return'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" '+(e||'')+'/>'},p=function(d,f,e){return'<path d="'+d+'" fill="'+f+'" '+(e||'')+'/>'},ln=function(d,s,w,e){return'<path d="'+d+'" fill="none" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+(e||'')+'/>'},tx=function(x,y,s,t,f){return'<text x="'+x+'" y="'+y+'" font-size="'+s+'" text-anchor="middle" direction="rtl" fill="'+f+'">'+t+'</text>'},g=function(t,e){return'<g '+(e||'')+'>'+t+'</g>'};
var P={cream:'#f8ead2',stone:'#efd8b4',rose:'#dd9a84',clay:'#c9694e',green:'#5a9f74',leaf:'#7dbb7f',blue:'#2f6690',sky:'#8cc7e0',must:'#f0b53c',wood:'#9a6240',dark:'#3a2b52',pink:'#f39ab5',plum:'#8a5a9e'};
/* الناس */
function person(o){var s=o.skin||'#f2c49b',h=o.hair||'#4a2f25',t=o.shirt,k=o.kid,q='';
 if(o.st==='long')q+=p('M-40-172Q-46-104-32-100H32Q46-104 40-172Q32-214 0-214Q-32-214-40-172Z',h);
 if(o.st==='pig')q+=c(-45,-152,16,h)+c(45,-152,16,h)+c(-37,-164,6,P.pink)+c(37,-164,6,P.pink);
 if(o.st==='bun')q+=c(0,-214,17,h);
 q+=[-1,1].map(function(d){return g(ln('M'+13*d+'-62V-10',o.dress?s:o.pants||'#4d6a9a',o.dress?12:19)+el_(17*d,-5,14,7,o.shoe||'#5b3a55'),'class="'+(d<0?'la':'lb')+'"')}).join('');
 q+=g(ln('M-23-117Q-46-100-41-72',t,15)+c(-41,-67,8.5,s),'class="ra"')+g(ln('M23-117Q46-100 41-72',t,15)+c(41,-67,8.5,s),'class="rb"');
 q+=o.dress?p('M-22-128Q0-137 22-128L42-44Q0-32-42-44Z',t)+p('M-38-58Q0-46 38-58L41-46Q0-34-41-46Z','#fff','opacity=".45"'):p('M-25-126Q0-137 25-126L29-58Q0-49-29-58Z',t);
 if(o.coat)q+=p('M-27-127Q0-137 27-127L33-38Q18-34 7-38L0-118-7-38Q-18-34-33-38Z','#fff')+ln('M-10-128Q-12-98 0-94Q12-98 10-128',P.blue,4)+c(0,-90,5,P.blue);
 if(o.apron)q+=p('M-17-116H17L22-46Q0-38-22-46Z','#fff')+r(-9,-82,18,13,3,P.must);
 q+=r(-8,-140,16,16,5,s)+c(-37,-165,7,s)+c(37,-165,7,s)+c(0,-169,38,s);
 var F='M-38-170Q-40-212 0-213Q40-212 38-170Q24-196-6-194Q-28-192-38-170Z';
 if(o.st==='curl')q+=c(-28,-196,14,h)+c(-10,-206,15,h)+c(11,-206,15,h)+c(29,-195,14,h)+c(-37,-182,10,h)+c(37,-181,10,h);else if(o.st==='grey')q+=p('M-39-166Q-44-190-30-190Q-36-176-33-162ZM39-166Q44-190 30-190Q36-176 33-162Z',h)+p('M-16-154Q0-162 16-154Q8-148 0-151Q-8-148-16-154Z',h);else q+=p(F,h);
 if(o.hat==='chef')q+=p('M-31-196Q-50-228-22-232Q0-252 22-232Q50-228 31-196Z','#fff')+r(-32,-204,64,13,5,'#f1e6dc');
 if(o.bow)q+=p('M0-208L-19-220V-197ZM0-208L19-220V-197Z',o.bow)+c(0,-208,5,o.bow);
 q+=g(c(-13,-168,4.8,'#33223f')+c(13,-168,4.8,'#33223f')+c(-11.5,-170,1.6,'#fff')+c(14.5,-170,1.6,'#fff'),'class="ey" style="animation-delay:-'+(o.n||'').length*.7+'s"')+c(-22,-156,6,'#ef8f86','opacity=".5"')+c(22,-156,6,'#ef8f86','opacity=".5"');
 if(o.glass)q+='<g fill="none" stroke="#6b4a8a" stroke-width="3">'+c(-13,-168,10,'none')+c(13,-168,10,'none')+'<path d="M-3-168h6"/></g>';
 if(!(o.st==='grey'))q+='';q+=ln('M-9-153Q0-143 9-153','#9c3e4b',3.6,'class="mc"')+el_(0,-149,8,9,'#9c3e4b','class="mo"');
 if(o.crown)q+=p('M-27-203L-32-238L-14-222L0-246L14-222L32-238L27-203Q0-212-27-203Z','#ffce54')+c(0,-216,4.5,'#e2504a')+c(-17,-213,3.5,P.blue)+c(17,-213,3.5,P.blue);if(o.bag)q+=p('M24-66H66L62-14H28Z','#f6b6c8')+ln('M34-66Q45-88 56-66','#c9607f',4)+'<text x="45" y="-32" font-size="22" text-anchor="middle">🦄</text>';if(o.bask)q+=p('M20-58H70L62-24H28Z','#5a9f74')+ln('M26-58Q45-92 64-58','#3f7f62',5)+ln('M32-52L36-30M45-52V-30M58-52L54-30','#ffffff88',3);if(o.band)q+=g(r(-15,-5,30,10,5,'#f6d3ae')+r(-5,-5,10,10,0,'#eebf92'),'transform="translate(-14 -188) rotate(-18)"');
 return g(q,'transform="scale('+(k||1)+')"')}
/* طعام وأغراض: نقطة الأصل تحت بالنص */
var FOOD={
apple:p('M0-44C-34-58-40-4-14 0Q0-5 14 0C40-4 34-58 0-44Z','#e2504a')+ln('M0-44Q1-54 7-59','#7a4a2c',4)+p('M6-52Q20-66 28-52Q16-44 6-52Z',P.green),
tomato:el_(0,-22,26,22,'#e8553f')+p('M0-44l6 7 12-2-8 8 2 6-12-5-12 5 2-6-8-8 12 2Z',P.green),
carrot:p('M-10-62Q0-70 10-62L3-4Q0 2-3-4Z','#f2893a')+ln('M0-64L-10-84M0-64V-88M0-64L10-84',P.green,6),
cheese:p('M-34 0V-24L24-46Q36-30 36 0Z','#f7cf5a')+c(-10,-13,6,'#e3b23a')+c(14,-22,7,'#e3b23a')+c(22,-7,4,'#e3b23a'),
egg:p('M0-48C18-48 26-22 24-14C20 4-20 4-24-14C-26-22-18-48 0-48Z','#fff5e6')+el_(-7,-30,5,9,'#fff'),
olive:el_(-9,-14,13,15,'#6f8b3a')+el_(11,-12,13,14,'#56732c')+c(-6,-19,4,'#e2504a'),
zaatar:el_(0,-7,26,9,'#7f8f45')+c(-9,-9,2.4,'#e9dca8')+c(5,-11,2.4,'#e9dca8')+c(12,-6,2.4,'#e9dca8')};
function manou(o){var b=o.baked,q=el_(0,-12,62,16,b?'#d79a55':'#f0dcb8')+el_(0,-17,62,17,b?'#e9b46d':'#fbeed4')+(b?el_(0,-18,50,12,'#f2c988'):'');(o.top||[]).forEach(function(t,i){if(t==='zaatar')q+=el_(0,-18,47,11,'#7f8f45','opacity=".85"')+[-26,-10,6,22,34].map(function(x,j){return c(x,-18+(j%2?4:-4),2.4,'#efe2b0')}).join('');if(t==='cheese')q+=[-30,-8,14,34].map(function(x,j){return el_(x,-18+(j%2?4:-3),12,5,b?'#ffdc6b':'#fff3c9')}).join('');if(t==='tomato')q+=[-20,4,26].map(function(x,j){return el_(x,-19+(j%2?4:-3),9,4.5,'#e8553f')}).join('');if(t==='olive')q+=[-34,-14,10,30].map(function(x,j){return el_(x,-17+(j%2?-5:4),5,3.4,'#56732c')}).join('')});if(b)q+=ln('M-16-38q-6-8 0-16M14-38q-6-8 0-16','#fff',4,'class="steam"');return q}
var SCOOP={'فريز':'#f48aa5','فستق':'#a9cf7c','شوكولا':'#8a5a42','حليب':'#fff6e6','مانجا':'#ffbe4d'};
function cone(o){var q=p('M-22-70H22L4-3Q0 3-4-3Z','#e3a55c')+ln('M-15-58L8-16M15-58L-8-16M-20-66L2-10','#c98844',2.5),y=-76;(o.sc||[]).forEach(function(f){q+=c(0,y-14,26,SCOOP[f])+el_(0,y+2,27,8,SCOOP[f])+el_(-9,y-22,6,5,'#fff','opacity=".45"');y-=32});if(o.spr&&o.sc.length)q+=[[-14,-2,P.blue],[2,-10,P.clay],[14,0,P.green],[-3,6,P.must],[9,-16,P.plum]].map(function(a){return r(a[0]-4,y+18+a[1],9,4,2,a[2])}).join('')+c(0,y-2,8,'#d8334a');return q}
function soup(o){return p('M-38-30H38Q34 0 0 0Q-34 0-38-30Z','#fff')+el_(0,-30,38,10,'#f0e2d0')+el_(0,-30,32,7,o.col||'#e8a04a')+ln('M-10-44q-6-8 0-16M10-44q-6-8 0-16','#fff',4,'class="steam"')}
function shirt(col){return p('M-20-62L-46-46L-36-26L-26-32V0H26V-32L36-26L46-46L20-62Q0-48-20-62Z',col)+p('M-20-62Q0-48 20-62L13-64Q0-56-13-64Z','#fff','opacity=".5"')}
/* حيوانات */
function cat(o){return ln('M40-26Q72-34 60-66','#e59a4c',12)+el_(8,-26,38,25,'#e59a4c')+ln('M-16-10V-4M6-8V-4M30-10V-4','#e59a4c',13)+c(-28,-50,25,'#e59a4c')+p('M-50-58L-50-84L-32-72ZM-8-58L-6-84L-24-72Z','#e59a4c')+c(-37,-52,3.6,P.dark)+c(-20,-52,3.6,P.dark)+p('M-32-45h8l-4 5Z','#c95a63')+ln('M-28-40q-5 5-9 1M-28-40q5 5 9 1',P.dark,2)+ln('M2-48v12M14-50v12M26-46v10','#c97a30',5)+(o.band?g(r(-15,-5,30,10,5,'#fff')+r(-5,-5,10,10,0,'#f2dcc8'),'transform="translate(-30 -70) rotate(-12)"'):'')}
function duck(){return p('M-44-16Q-52-34-36-32Q-10-38 8-24Q20-56 38-42Q50-30 36-18Q34 2 0 2Q-36 2-44-16Z','#fff')+c(31,-40,15,'#fff')+p('M44-42L62-37L44-32Z',P.must)+c(34,-44,3,P.dark)+p('M-26-18Q-8-30 8-16Q-8-2-26-18Z','#e9e2ee')}
/* سيارات: النظر لليمين */
function wheel(x){return c(x,-16,18,'#3c3350')+c(x,-16,8,'#d9d3e3')}
function carArt(o){var k=o.kind;
 if(k==='bus')return r(-150,-132,300,112,22,o.col||'#4f9d8f')+r(-150,-60,300,12,0,'#f8ead2')+r(-134,-116,62,46,9,'#d5eef2')+r(-62,-116,62,46,9,'#d5eef2')+r(10,-116,62,46,9,'#d5eef2')+r(84,-116,56,86,9,'#bfe2ea')+wheel(-86)+wheel(86)+c(146,-38,8,'#ffe48a');
 if(k==='taxi')return p('M-104-62Q-100-64-66-64L-44-106Q-40-112-30-112H30Q42-112 50-102L74-64Q112-62 114-42V-22H-112V-44Q-112-60-104-62Z',P.must)+p('M-52-66L-36-98H-4V-66ZM6-66V-98H30Q36-98 40-92L58-66Z','#d5eef2')+[-98,-74,-50,-26,-2,22,46,70].map(function(x,i){return r(x,-54+(i%2?8:0),12,8,0,P.dark)+r(x+12,-46-(i%2?8:0),12,8,0,P.dark)}).join('')+r(-18,-128,40,17,6,P.clay)+wheel(-62)+wheel(66)+c(108,-44,7,'#fff6c9');
 if(k==='veg')return r(-130,-58,256,34,9,P.clay)+p('M50-58V-112Q50-120 60-120H92Q102-120 108-108L126-58Z',P.clay)+p('M62-66V-106H90Q95-106 98-100L112-66Z','#d5eef2')+r(-130,-78,172,22,5,'#a9714a')+[-112,-84,-56,-28,0,24].map(function(x,i){return c(x,-86,15,['#e2504a','#f2893a','#7dbb7f','#e2504a','#8a5a9e','#f0b53c'][i])}).join('')+wheel(-78)+wheel(80)+c(122,-42,7,'#fff6c9');
 return ln('M-58-22L-20-62L26-62L62-22M-20-62L6-22L26-62M-26-78H-10M26-62L22-92H40',P.plum,8)+'<g fill="none" stroke="#3c3350" stroke-width="7">'+c(-58,-22,24,'none')+c(62,-22,24,'none')+'</g>'+r(-84,-96,56,34,6,'#d8a35d')+[-74,-60,-46].map(function(x){return el_(x,-97,9,12,'#eec07f')}).join('')}
var SEATS={bus:[[-103,-72],[-31,-72],[41,-72],[112,-66]],taxi:[[-26,-66],[26,-66]],veg:[[84,-66]],bike:[[-16,-66]]};
/* نبات */
function tree(x,y,s,a){return g(ln('M0 0V-120M0-70L-34-112M0-84L32-122',P.wood,20)+c(-48,-150,56,P.green)+c(42,-156,60,P.green)+c(0,-204,64,P.leaf)+c(-30,-172,40,P.leaf)+(a?[[-60,-140],[-16,-196],[34,-210],[58,-148],[10,-150]].map(function(q){return c(q[0],q[1],11,a)}).join(''):''),'transform="translate('+x+' '+y+') scale('+s+')"')}
function cypress(x,y,s){return g(r(-7,-30,14,30,2,P.wood)+p('M0-250Q40-120 30-40Q0-20-30-40Q-40-120 0-250Z','#3f7f62')+p('M0-250Q12-120 6-32Q-20-28-30-40Q-40-120 0-250Z','#4d9272'),'transform="translate('+x+' '+y+') scale('+s+')"')}
function jas(x,y,w){var q='';for(var i=0;i<w/16;i++){var a=x+i*16,b=y+Math.sin(i*1.7)*13;q+=c(a,b,15,i%2?P.green:P.leaf)}for(i=0;i<w/24;i++)q+=c(x+i*24+5,y+Math.cos(i*2.3)*12,4.5,'#fff');return q}
/* حجر أبلق */
function ablaq(x,y,w,h,a,b){var q=r(x,y,w,h,0,a);for(var i=0;i<h/36;i+=2)q+=r(x,y+i*36,w,Math.min(36,h-i*36),0,b);return q}
function arch(x,y,w,h,f,e){return p('M'+x+' '+(y+h)+'V'+(y+w*.52)+'Q'+x+' '+(y+w*.16)+' '+(x+w/2)+' '+y+'Q'+(x+w)+' '+(y+w*.16)+' '+(x+w)+' '+(y+w*.52)+'V'+(y+h)+'Z',f,e)}
function win(x,y,w,h,cl){return arch(x-7,y-8,w+14,h+12,cl||P.clay)+arch(x,y,w,h,P.sky)+arch(x,y,w,h,'#ffd978','class="nt"')+ln('M'+(x+w/2)+' '+(y+4)+'V'+(y+h)+'M'+x+' '+(y+h*.58)+'H'+(x+w),cl||P.clay,5)}
function door(x,y,w,h,f,go){return g(arch(x-14,y-16,w+28,h+16,P.cream)+arch(x-6,y-7,w+12,h+7,P.rose)+arch(x,y,w,h,f)+ln('M'+(x+w/2)+' '+(y+8)+'V'+(y+h),'#00000030',4)+[.42,.62,.82].map(function(k){return c(x+w*.25,y+h*k,5,'#ffffff55')+c(x+w*.75,y+h*k,5,'#ffffff55')}).join('')+c(x+w/2+11,y+h*.66,7,P.must),'data-t="go:'+go+'"')}
function sign(x,y,w,t,f){return r(x-w/2,y,w,58,16,f)+r(x-w/2+6,y+6,w-12,46,12,'#ffffff22')+tx(x,y+42,36,t,'#fff')}
function awn(x,y,w,a,b){var n=Math.round(w/44),q='',k=w/n;for(var i=0;i<n;i++)q+=p('M'+(x+i*k)+' '+y+'h'+k+'v44a'+k/2+' '+k/2+' 0 0 1-'+k+' 0Z',i%2?a:b);return q}
