(function(){
var btn=document.createElement('button');btn.textContent='প্রিভিউ';
var te=$('te');te.parentNode.insertBefore(btn,te.nextSibling);
var box=document.createElement('div');box.className='ui';
box.style.cssText='display:none;position:fixed;left:0;top:0;right:0;bottom:0;overflow:auto;background:#eef1f5;z-index:98';
box.innerHTML='<div class="row"><button id="pvx">← ফিরুন</button><button id="pvp" class="p">প্রিন্ট / PDF</button></div><div id="pvs"></div>';
document.body.appendChild(box);
var page='';

function first(l){return ((S.pages[l]||[])[0]||'').trim()}
function fontOf(bn){var f=bn?S.fb:S.fe;return (f?fam(f)+',':'')+(bn?"'Noto Sans Bengali',sans-serif":"Arial,sans-serif")}
function half(bn,x,lim){
var ff=fontOf(bn),m=fsz(bn,ff);if(!m)return null;
var words=first(bn?'bn':'en').split(/\s+/),t=words[0]||'';
for(var i=1;i<words.length;i++){var n=t+' '+words[i];if(m.c.measureText(n).width*m.k>lim)break;t=n}
var sk=skel(bn,ff,t,x,lim);return sk?{ff:ff,t:t,sk:sk,x:x}:null}
function line(x1,x2,y,c){return '<line x1="'+x1+'" y1="'+y+'" x2="'+x2+'" y2="'+y+'" stroke="'+c+'" stroke-width="0.3" stroke-opacity="0.6" stroke-dasharray="1.2 '+(0.3+S.sg*0.35).toFixed(2)+'"/>'}
function row(p,i,B,dot){
if(i===0)return '<text x="'+p.x+'" y="'+B+'" font-family="'+p.ff+'" font-size="'+p.sk.f+'" fill="#111">'+esc(p.t)+'</text>';
return '<path transform="translate(0 '+B+')" d="'+p.sk.d+'" fill="none" stroke="#333" stroke-width="0.35" stroke-linejoin="round" stroke-dasharray="1.1 '+dot+'"/>'}

function make(){
var K=KK(),b=half(true,13,89),e=half(false,109,89);
if(!b||!e)return '';
var pitch=Math.max(12*K+3,4.8*K+b.sk.h),n=Math.min(20,Math.floor(264/pitch));pitch=264/n;
var top=20,h='<rect width="210" height="297" fill="#fff"/>';
for(var i=0;i<n;i++){
var y=top+i*pitch,B=y+b.sk.b;
h+=line(12,104,y,'#4a78ad')+line(12,104,y+5*K,'#4a78ad');
h+=line(108,200,B-12*K,'#7b6fc4')+line(108,200,B-6*K,'#7b6fc4')+line(108,200,B,'#d9708a');
if(i<n-1&&i<S.dl){var dot=(0.6+i*(S.fade?S.lv*0.06:0)).toFixed(2);h+=row(b,i,B,dot)+row(e,i,B,dot)}
}
h+=line(12,104,top+n*pitch,'#4a78ad');
h+='<line x1="106" y1="'+top+'" x2="106" y2="'+(top+n*pitch)+'" stroke="#999" stroke-width="0.3"/>';
h+='<text x="105" y="291" font-family="sans-serif" font-size="3.5" text-anchor="middle" fill="#222">বাংলা '+(S.pb||'অটো')+' • English '+(S.pe||'auto')+'</text>';
return '<svg viewBox="0 0 210 297" style="width:100%;max-width:560px;display:block;margin:0 auto;background:#fff">'+h+'</svg>'}

btn.onclick=function(){loadFont(S.fb,function(){loadFont(S.fe,function(){
page=make();$('pvs').innerHTML=page||'দুই ভাষার প্রথম পাতায় লেখা আছে কিনা দেখুন';box.style.display='block'})})};
$('pvx').onclick=function(){box.style.display='none'};
$('pvp').onclick=function(){if(!page)return;$('printBox').innerHTML=page;document.body.className='multi';if(A){A.printPage('bn')}};
})();
