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
var names=Object.keys(ART),M=S.margin,h='<rect width="210" height="297" fill="#fff"/>';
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
render=function(bn,fn,txt){if(ART_ON){drawArt()}else{oldRender(bn,fn,txt)}};
function mode(on){
ART_ON=on;
bar.style.display=on?'flex':'none';
$('txt').style.display=on?'none':'';
btn.className=on?'p':'';
if(on){tb.className='';te.className='';drawArt()}
}
btn.onclick=function(){mode(true)};
[tb,te].forEach(function(b){b.addEventListener('click',function(){mode(false);ui();draw()})});
})();
