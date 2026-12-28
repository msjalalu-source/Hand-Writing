(function(){
var SKIP=['lang','tb','te','pages','pi','num','p8','k1'];

function limit(id,stop,msg){
var b=$(id),old=b.onclick;
b.onclick=function(){
if(S.lang==='bn'&&stop(window.HWNL)){$('fzn').textContent=msg;return}
old.apply(this,arguments)};
}
limit('fzm',function(n){return n>=20},'সর্বোচ্চ ২০ লাইন');
limit('fzp',function(n){return n<=10},'সর্বনিম্ন ১০ লাইন');

var row=document.createElement('div');row.className='row';
var sb=document.createElement('button'),rb=document.createElement('button'),msg=document.createElement('small');
sb.textContent='ডিফল্ট হিসেবে সেভ';rb.textContent='ডিফল্টে ফিরুন';
row.appendChild(sb);row.appendChild(rb);row.appendChild(msg);
$('set').appendChild(row);

sb.onclick=function(){
var d={};
for(var k in S){if(SKIP.indexOf(k)<0)d[k]=S[k]}
try{localStorage.setItem('hwdef',JSON.stringify(d));msg.textContent='সেভ হয়েছে'}catch(e){msg.textContent='সেভ হয়নি'}
};
rb.onclick=function(){
var d=null;
try{d=JSON.parse(localStorage.getItem('hwdef'))}catch(e){}
if(!d){msg.textContent='আগে ডিফল্ট সেভ করুন';return}
for(var k in S){if(SKIP.indexOf(k)<0)delete S[k]}
for(var j in d){S[j]=d[j]}
save();location.reload();
};
})();
