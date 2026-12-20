var ART_ON=false,ART={},ART_PICK='সব একসাথে';
(function(){
function curve(f,n){var p=[];for(var i=0;i<=n;i++)p.push(f(i/n));return p}
function path(){var a=arguments,p=[];for(var i=0;i<a.length-1;i++){var s=a[i],e=a[i+1],n=Math.ceil(Math.hypot(e[0]-s[0],e[1]-s[1])/5);for(var j=i?1:0;j<=n;j++)p.push([s[0]+(e[0]-s[0])*j/n,s[1]+(e[1]-s[1])*j/n])}return p}
function ring(cx,cy,r){return curve(function(t){var a=t*2*Math.PI-Math.PI/2;return[cx+r*Math.cos(a),cy+r*Math.sin(a)]},Math.ceil(r*1.3)+12)}
function petals(n,r,d){return curve(function(t){var a=t*2*Math.PI,q=r+d*Math.abs(Math.sin(a*n/2));return[300+q*Math.cos(a),300+q*Math.sin(a)]},500)}
function poly(n,r,skip){var v=[];for(var i=0;i<=n;i++){var a=i*skip*2*Math.PI/n-Math.PI/2;v.push([300+r*Math.cos(a),300+r*Math.sin(a)])}return path.apply(null,v)}
ART['বৃত্ত']=function(){return[ring(300,300,200)]};
ART['বর্গ']=function(){return[path([110,110],[490,110],[490,490],[110,490],[110,110])]};
ART['ত্রিভুজ']=function(){return[path([300,90],[500,460],[100,460],[300,90])]};
ART['তারা']=function(){return[poly(5,220,2)]};
ART['হৃদয়']=function(){return[curve(function(t){var a=t*2*Math.PI;return[300+13*16*Math.pow(Math.sin(a),3),285-13*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))]},300)]};
ART['ঢেউ']=function(){return[200,300,400].map(function(y){return curve(function(t){return[80+440*t,y+35*Math.sin(t*4*Math.PI)]},150)})};
ART['প্যাঁচ']=function(){return[curve(function(t){var a=t*6*Math.PI,r=10+210*t;return[300+r*Math.cos(a),300+r*Math.sin(a)]},500)]};
ART['ফুল']=function(){return[petals(6,100,120),ring(300,300,55)]};
ART['পাতা']=function(){var f=function(s){return curve(function(t){return[100+400*t,300+s*150*Math.sin(Math.PI*t)]},120)};return[f(-1),f(1),path([80,300],[500,300])]};
ART['মাছ']=function(){var f=function(s){return curve(function(t){return[100+300*t,300+s*130*Math.sin(Math.PI*t)]},100)};return[f(-1),f(1),path([400,300],[500,200],[500,400],[400,300]),ring(180,270,16)]};
ART['ঘর']=function(){return[path([140,270],[300,110],[460,270],[140,270]),path([160,270],[160,490],[440,490],[440,270]),path([260,490],[260,370],[340,370],[340,490])]};
ART['ঘনক']=function(){return[path([120,220],[380,220],[380,480],[120,480],[120,220]),path([120,220],[220,120],[480,120],[380,220]),path([480,120],[480,380],[380,480])]};
ART['ম্যান্ডালা ১']=function(){return[ring(300,300,45),petals(8,75,70),ring(300,300,170),petals(16,185,40)]};
ART['ম্যান্ডালা ২']=function(){return[poly(8,230,3),ring(300,300,90),petals(8,30,55)]};
var OLD=Object.keys(ART);
function arc(cx,cy,rx,ry,a0,a1){var d=a1-a0,n=Math.max(8,Math.ceil(Math.abs(d)*Math.PI/180*Math.max(rx,ry)/5));return curve(function(t){var a=(a0+d*t)*Math.PI/180;return[cx+rx*Math.cos(a),cy+ry*Math.sin(a)]},n)}
function qd(p0,p1,p2){var n=Math.max(10,Math.ceil((Math.hypot(p1[0]-p0[0],p1[1]-p0[1])+Math.hypot(p2[0]-p1[0],p2[1]-p1[1]))/5));return curve(function(t){var u=1-t;return[u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0],u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1]]},n)}
function box(x,y,w,h){return path([x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y])}
function join(){var o=[];for(var i=0;i<arguments.length;i++){o=o.concat(i?arguments[i].slice(1):arguments[i])}return o}
function star5(cx,cy,r){var v=[];for(var i=0;i<=10;i++){var a=i*Math.PI/5-Math.PI/2,q=i%2?r*0.42:r;v.push([cx+q*Math.cos(a),cy+q*Math.sin(a)])}return path.apply(null,v)}
function sq(r,a0){var v=[];for(var i=0;i<=4;i++){var a=(a0+i*90)*Math.PI/180;v.push([300+r*Math.cos(a),300+r*Math.sin(a)])}return path.apply(null,v)}
ART['চাঁদ ও তারা']=function(){var d=70,r1=190,r2=160,a=(r1*r1-r2*r2+d*d)/(2*d),h=Math.sqrt(r1*r1-a*a),g=Math.atan2(h,a)*180/Math.PI,g2=Math.atan2(h,a-d)*180/Math.PI,m=function(p){return p.map(function(q){return[q[0]+50,q[1]]})};return[m(join(arc(280,300,r1,r1,g,360-g),arc(280+d,300,r2,r2,360-g2,g2))),m(star5(380,300,75))]};
ART['মসজিদ']=function(){var mn=function(c){return[path([c-22,500],[c-22,290],[c-34,290],[c-34,268],[c+34,268],[c+34,290],[c+22,290],[c+22,500]),path([c-18,268],[c-18,205]),path([c+18,268],[c+18,205]),arc(c,205,18,40,180,360),path([c,165],[c,140])]},wn=function(x){return join(path([x-15,470],[x-15,438]),arc(x,438,15,15,180,360),path([x+15,438],[x+15,470],[x-15,470]))};return[path([60,500],[540,500]),path([190,500],[190,330],[410,330],[410,500]),arc(300,330,110,95,180,360),path([300,235],[300,200]),ring(300,188,12),join(path([265,500],[265,425]),arc(300,425,35,35,180,360),path([335,425],[335,500])),wn(225),wn(375)].concat(mn(105),mn(495))};
ART['মেহরাব']=function(){var o=join(path([150,520],[150,300]),arc(450,300,300,300,180,240),arc(150,300,300,300,300,360),path([450,300],[450,520],[150,520])),i=join(path([200,520],[200,330]),arc(400,330,200,200,180,240),arc(200,330,200,200,300,360),path([400,330],[400,520]));return[o,i,path([300,170],[300,222]),ring(300,242,20),path([90,520],[510,520])]};
ART['ফানুস']=function(){var bx=function(y,k){var t=(y-190)/210;return k*Math.sin(Math.PI*t)},side=function(s,k,x0){return curve(function(t){return[x0+s*k*Math.sin(Math.PI*t),190+210*t]},60)},hz=function(y){return path([210-bx(y,40),y],[390+bx(y,40),y])};return[ring(300,58,18),path([300,76],[300,110]),join(path([210,170]),arc(300,170,90,60,180,360)),box(200,170,200,20),side(-1,40,210),side(1,40,390),side(-1,18,260),side(1,18,340),path([300,190],[300,400]),hz(250),hz(340),box(200,400,200,20),path([210,420],[250,470],[350,470],[390,420]),path([300,470],[300,505]),ring(300,522,15)]};
ART['কাবা শরিফ']=function(){return[box(130,200,260,280),path([130,200],[220,150],[480,150],[390,200]),path([480,150],[480,430],[390,480]),path([130,255],[390,255]),path([130,278],[390,278]),path([390,255],[480,205]),path([390,278],[480,228]),path([290,480],[290,370],[350,370],[350,480]),path([60,480],[130,480])]};
ART['তসবি']=function(){var o=[],i,a,bx=300,by=235,R=140;for(i=0;i<18;i++){a=(-90+i*20)*Math.PI/180;o.push(ring(bx+R*Math.cos(a),by+R*Math.sin(a),i==9?23:17))}o.push(path([300,398],[300,420]),ring(300,437,15),ring(300,470,15),path([300,485],[284,540],[316,540],[300,485]),path([300,485],[300,540]));return o};
ART['রেহাল']=function(){var L=qd([140,250],[220,160],[300,235]),Rr=qd([460,250],[380,160],[300,235]);return[path([160,500],[195,500],[440,282],[405,282],[160,500]),path([440,500],[405,500],[160,282],[195,282],[440,500]),L,Rr,path([140,250],[140,278],[460,278],[460,250]),path([300,235],[300,278])]};
ART['কুরআন শরিফ']=function(){var o=[],k,d,mir=function(l){return l.map(function(q){return[600-q[0],q[1]]})},tl=function(d){return qd([70,200],[190,150],[300,200]).filter(function(q,i,a){return i>=a.length*0.12&&i<=a.length*0.88}).map(function(q){return[q[0],q[1]+d]})},pg=function(){var r=[qd([70,200],[190,150],[300,200]),qd([300,420],[190,370],[70,420]),path([70,420],[70,200]),qd([70,434],[190,384],[300,434]),path([70,420],[70,434]),path([300,200],[300,434])];for(k=0;k<5;k++){r.push(tl(42+k*30))}return r},L=pg();for(k=0;k<L.length;k++){o.push(L[k]);o.push(mir(L[k]))}o.push(path([290,430],[290,495],[300,480],[310,495],[310,430]));return o};
ART['আট কোণা তারা']=function(){return[ring(300,300,240),sq(205,-90),sq(205,-45),ring(300,300,60),ring(300,300,22)]};
var ISL=Object.keys(ART).filter(function(n){return OLD.indexOf(n)<0});

var tb=$('tb'),te=$('te'),btn=te.cloneNode(false);
btn.id='ta';btn.textContent='আর্ট';btn.className='';
te.parentNode.insertBefore(btn,te.nextSibling);
var bar=document.createElement('div');bar.className='row';bar.style.display='none';
tb.parentNode.parentNode.insertBefore(bar,$('txt'));
['সব একসাথে'].concat(Object.keys(ART)).forEach(function(n){
var b=document.createElement('button');b.textContent=n;
b.onclick=function(){ART_PICK=n;drawArt()};bar.appendChild(b);
});
function drawArt(){
var names=catNames(),M=S.margin,h='<rect width="210" height="297" fill="#fff"/>';
var top=M?22:8,left=M?14:7,cw=(210-2*left)/4,rh=(M?252:280)/6,size=Math.min(cw,rh);
var step=S.fade?S.lv*0.15:0;
for(var r=0;r<6;r++){
var n=ART_PICK==='সব একসাথে'?names[r*2%names.length]:ART_PICK;
var n2=ART_PICK==='সব একসাথে'?names[(r*2+1)%names.length]:ART_PICK;
for(var c=0;c<4;c++){
var k=size/560,ox=left+c*cw+cw/2-300*k,oy=top+r*rh+rh/2-300*k,d='';
ART[c<2?n:n2]().forEach(function(l){l.forEach(function(q,i){d+=(i?'L':'M')+(ox+q[0]*k).toFixed(2)+' '+(oy+q[1]*k).toFixed(2)})});
h+='<path d="'+d+'" fill="none" stroke="#333" stroke-width="0.35" stroke-dasharray="1.1 '+(0.6+r*step).toFixed(2)+'"/>';
}
}
if(M){
h+='<g font-family="sans-serif" font-size="3.6" fill="#222"><text x="14" y="15">আঁকি ও শিখি</text><text x="196" y="15" text-anchor="end">তারিখ: ....................</text><text x="14" y="285">শিক্ষকের মন্তব্য: ভালো / খুব ভালো / চমৎকার</text></g>';
}
$('sheet').innerHTML=h;
Array.prototype.forEach.call(bar.children,function(b){b.className=b.textContent===ART_PICK?'p':''});
}
var oldRender=render;
var ART_CAT='আকার';
var cbar=document.createElement('div');cbar.className='row';cbar.style.display='none';
bar.parentNode.insertBefore(cbar,bar);
function catNames(){return ART_CAT==='ইসলামিক'?ISL:OLD}
function fillBar(){
bar.innerHTML='';
['সব একসাথে'].concat(catNames()).forEach(function(n){var b=document.createElement('button');b.textContent=n;b.onclick=function(){ART_PICK=n;drawArt()};bar.appendChild(b)});
Array.prototype.forEach.call(cbar.children,function(b){b.className=b.textContent===ART_CAT?'p':''});
}
['আকার','ইসলামিক'].forEach(function(c){var b=document.createElement('button');b.textContent=c;b.onclick=function(){ART_CAT=c;ART_PICK='সব একসাথে';fillBar();drawArt()};cbar.appendChild(b)});
fillBar();
render=function(bn,fn,txt){if(ART_ON){drawArt()}else{oldRender(bn,fn,txt)}};
function mode(on){
ART_ON=on;
bar.style.display=on?'flex':'none';cbar.style.display=on?'flex':'none';
$('txt').style.display=on?'none':'';
btn.className=on?'p':'';
if(on){tb.className='';te.className='';drawArt()}
}
btn.onclick=function(){mode(true)};
[tb,te].forEach(function(b){b.addEventListener('click',function(){mode(false);ui();draw()})});
})();
