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
var b=document.createElement('button');
b.textContent='ডিফল্ট সেটিং';
row.appendChild(b);
$('set').appendChild(row);

b.onclick=function(){
for(var k in S){if(SKIP.indexOf(k)<0)delete S[k]}
save();location.reload();
};
})();
