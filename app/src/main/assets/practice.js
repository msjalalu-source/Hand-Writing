var PR={lang:'bn',ch:'অ',n:0,pts:[],seen:[],last:null,busy:false,perfect:true,job:0};
(function(){
var SETS={
bn:'অ আ ই ঈ উ ঊ ঋ এ ঐ ও ঔ ক খ গ ঘ ঙ চ ছ জ ঝ ঞ ট ঠ ড ঢ ণ ত থ দ ধ ন প ফ ব ভ ম য র ল শ ষ স হ ড় ঢ় য় ৎ ং ঃ ০ ১ ২ ৩ ৪ ৫ ৬ ৭ ৮ ৯'.split(' '),
en:'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z a b c d e f g h i j k l m n o p q r s t u v w x y z 0 1 2 3 4 5 6 7 8 9'.split(' '),
art:Object.keys(ART)};
var W=600,OUT=27,IN=11.7;
function el(t,css,txt){var e=document.createElement(t);e.style.cssText=css;if(txt)e.textContent=txt;return e}
var BT='font-size:17px;padding:8px 14px;margin:3px;border:1px solid #bbb;border-radius:10px;background:#fff;color:#222';
var box=el('div','display:none;position:fixed;left:0;top:0;right:0;bottom:0;overflow:auto;background:#eef2f7;color:#222;z-index:99;padding:10px;text-align:center');
var bar=el('div',''),back=el('button',BT,'← ফিরুন'),bb=el('button',BT,'বাংলা'),be=el('button',BT,'English'),ba=el('button',BT,'আর্ট');
var info=el('div','font-size:18px;margin:6px;min-height:26px');
var cv=el('canvas','width:100%;max-width:420px;background:#fff;border-radius:14px;touch-action:none');
cv.width=W;cv.height=W;
var again=el('button',BT,'↺ মুছে আবার');
var grid=el('div','margin-top:8px');
[back,bb,be,ba].forEach(function(e){bar.appendChild(e)});
[bar,info,cv,again,grid].forEach(function(e){box.appendChild(e)});
document.body.appendChild(box);
var x=cv.getContext('2d');
var gear=$('gear'),open=gear.cloneNode(false);
open.id='prac';open.textContent='অনুশীলন';
gear.parentNode.insertBefore(open,gear);
gear.parentNode.style.flexWrap='wrap';

function say(t,c){info.textContent=PR.ch+'  •  '+PR.n+' / 10'+(t?'  •  '+t:'');info.style.color=c||'#222'}
function stroke(lines,color,width){
x.strokeStyle=color;x.lineWidth=width;x.lineCap='round';x.lineJoin='round';
lines.forEach(function(p){x.beginPath();x.moveTo(p[0][0],p[0][1]);if(p.length<2)x.lineTo(p[0][0]+0.1,p[0][1]);for(var i=1;i<p.length;i++)x.lineTo(p[i][0],p[i][1]);x.stroke()});
}
function paint(){
x.clearRect(0,0,W,W);
x.strokeStyle='#ccc';x.lineWidth=2;
[110,300,490].forEach(function(y){x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke()});
stroke(PR.lines,'#dde1f0',OUT*2);
stroke(PR.lines,'#b4b8c9',IN*2);
}
function reset(msg,color){
PR.seen=PR.pts.map(function(){return false});
PR.last=null;PR.perfect=true;PR.busy=false;
paint();say(msg,color);
}
function build(){
var job=++PR.job;PR.busy=true;PR.lines=[];PR.pts=[];x.clearRect(0,0,W,W);say('অপেক্ষা করুন');
if(PR.lang==='art'){PR.lines=ART[PR.ch]();PR.pts=[].concat.apply([],PR.lines);reset();return}
var fn=PR.lang==='bn'?S.fb:S.fe,ff=(fn?fam(fn)+',':'')+"'Noto Sans Bengali',Arial,sans-serif";
loadFont(fn,function(){
if(job!==PR.job)return;
var N=300,c=el('canvas','');c.width=N;c.height=N;
var g=c.getContext('2d');
g.font='200px '+ff;
var m=g.measureText(PR.ch),l=m.actualBoundingBoxLeft,r=m.actualBoundingBoxRight,u=m.actualBoundingBoxAscent,d=m.actualBoundingBoxDescent;
var k=Math.min(220/(l+r),220/(u+d));
g.font=(200*k)+'px '+ff;g.fillStyle='#000';
g.fillText(PR.ch,N/2-(r-l)*k/2,N/2+(u-d)*k/2);
var px=g.getImageData(0,0,N,N).data,a=new Uint8Array(N*N);
for(var i=0;i<N*N;i++){a[i]=px[i*4+3]>110?1:0}
skThin(a,N,N);
PR.lines=skTrace(a,N,N).map(function(p){if(p.length>6)p=skSmooth(p);return p.map(function(q){return[q[0]*2,q[1]*2]})});
PR.pts=[].concat.apply([],PR.lines);
reset();
});
}
function check(px,py){
var best=1e9;
for(var i=0;i<PR.pts.length;i++){
var dx=PR.pts[i][0]-px,dy=PR.pts[i][1]-py,q=dx*dx+dy*dy;
if(q<best)best=q;
if(q<OUT*OUT)PR.seen[i]=true;
}
if(best>IN*IN)PR.perfect=false;
return best<=(OUT+6)*(OUT+6);
}
function wrong(){
PR.busy=true;PR.last=null;say('দাগ বাইরে গেছে, আবার চেষ্টা করুন','#c00');
var job=PR.job;setTimeout(function(){if(job===PR.job)reset('আবার আঁকুন')},900);
}
function done(){
var hit=PR.seen.filter(Boolean).length;
if(!PR.pts.length||hit<PR.pts.length*0.93)return;
PR.n++;PR.busy=true;PR.last=null;
say(PR.perfect?'একদম পারফেক্ট':'ভালো হয়েছে','#0a7a2f');
var job=PR.job;
setTimeout(function(){
if(job!==PR.job)return;
if(PR.n>=10){say('১০ বার সম্পূর্ণ! অন্য অক্ষর বেছে নিন','#0a7a2f')}else{reset()}
},900);
}
function pos(e){var b=cv.getBoundingClientRect();return[(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*W/b.height]}
function move(p){
var a=PR.last,steps=Math.max(1,Math.ceil(Math.hypot(p[0]-a[0],p[1]-a[1])/5));
for(var i=1;i<=steps;i++){if(!check(a[0]+(p[0]-a[0])*i/steps,a[1]+(p[1]-a[1])*i/steps)){wrong();return}}
stroke([[a,p]],'#e02424',12.6);
PR.last=p;
}
cv.onpointerdown=function(e){
if(PR.busy||!e.isPrimary)return;
cv.setPointerCapture(e.pointerId);
var p=pos(e);PR.last=p;move(p);
};
cv.onpointermove=function(e){if(!PR.busy&&PR.last&&e.isPrimary)move(pos(e))};
cv.onpointerup=cv.onpointercancel=function(e){if(!PR.busy&&PR.last&&e.isPrimary){PR.last=null;done()}};

function pick(c){PR.ch=c;PR.n=0;box.scrollTop=0;build()}
function setLang(l){
PR.lang=l;
bb.style.background=l==='bn'?'#2f5f95':'#fff';bb.style.color=l==='bn'?'#fff':'#222';
be.style.background=l==='en'?'#2f5f95':'#fff';be.style.color=l==='en'?'#fff':'#222';
ba.style.background=l==='art'?'#2f5f95':'#fff';ba.style.color=l==='art'?'#fff':'#222';
grid.innerHTML='';
SETS[l].forEach(function(c){var b=el('button',BT+';min-width:52px;font-size:24px',c);b.onclick=function(){pick(c)};grid.appendChild(b)});
pick(SETS[l][0]);
}
open.onclick=function(){box.style.display='block';setLang(ART_ON?'art':S.lang)};
back.onclick=function(){PR.job++;box.style.display='none'};
bb.onclick=function(){setLang('bn')};
be.onclick=function(){setLang('en')};
ba.onclick=function(){setLang('art')};
again.onclick=function(){if(PR.n<10&&PR.pts.length)reset()};
})();
