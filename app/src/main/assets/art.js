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
function ell(cx,cy,rx,ry,rot){var c=Math.cos(rot),s=Math.sin(rot);return curve(function(t){var a=t*2*Math.PI,x=rx*Math.cos(a),y=ry*Math.sin(a);return[cx+x*c-y*s,cy+x*s+y*c]},48)}
function lens(x,y,a,L,W){var c=Math.cos(a),s=Math.sin(a),m=[x+L*c/2,y+L*s/2],t=[x+L*c,y+L*s];return join(qd([x,y],[m[0]-W*s,m[1]+W*c],t),qd(t,[m[0]+W*s,m[1]-W*c],[x,y]))}
function leaf(x,y,d,L,W){var a=d*Math.PI/180;return[lens(x,y,a,L,W),path([x,y],[x+L*Math.cos(a),y+L*Math.sin(a)])]}
function wob(cx,cy,R,b,k,ph,n){return curve(function(t){var a=t*2*Math.PI,r=R+b*Math.cos(k*a+ph);return[cx+r*Math.cos(a),cy+r*Math.sin(a)]},n||90)}
function spir(cx,cy,r0,r1,turns){return curve(function(t){var a=t*turns*2*Math.PI,r=r0+(r1-r0)*t;return[cx+r*Math.cos(a),cy+r*Math.sin(a)]},Math.ceil(turns*50))}
function fl5(cx,cy,s){var o=[ring(cx,cy,10*s)];for(var i=0;i<5;i++){var a=(-90+i*72)*Math.PI/180;o.push(ell(cx+30*s*Math.cos(a),cy+30*s*Math.sin(a),26*s,14*s,a))}return o}
ART['গোলাপ']=function(){return[wob(300,215,150,14,5,0),wob(300,215,106,10,5,Math.PI/5),spir(300,215,6,78,3.5),path([300,370],[296,450],[300,565])].concat(leaf(298,470,-145,170,46),leaf(300,430,-35,170,46))};
ART['শাপলা']=function(){var o=[],i,A=[-90,-62,-118,-35,-145],B=[-76,-104,-48,-132];for(i=0;i<A.length;i++)o.push(lens(300,420,A[i]*Math.PI/180,i<1?250:i<3?230:190,i<1?60:52));for(i=0;i<B.length;i++)o.push(lens(300,430,B[i]*Math.PI/180,160,40));o.push(curve(function(t){return[60+480*t,452+10*Math.sin(t*6*Math.PI)]},60),ell(470,500,70,16,0),path([470,500],[540,490]));return o};
ART['সূর্যমুখী']=function(){var o=[ring(300,225,78),ring(300,225,52),ring(300,225,26)],i;for(i=0;i<16;i++){o.push(lens(300+80*Math.cos(i*Math.PI/8),225+80*Math.sin(i*Math.PI/8),i*Math.PI/8,130,34))}o.push(path([300,432],[300,565]));return o.concat(leaf(300,540,-145,100,32),leaf(300,515,-35,100,32))};
ART['টিউলিপ']=function(){return[path([215,130],[262,205],[300,100],[338,205],[385,130]),qd([215,130],[185,290],[300,325]),qd([385,130],[415,290],[300,325]),qd([262,205],[268,275],[300,325]),qd([338,205],[332,275],[300,325]),path([293,328],[293,560]),path([307,328],[307,560])].concat(leaf(300,545,-128,260,52),leaf(300,545,-52,260,52))};
ART['বেলি ফুল']=function(){var o=[ring(300,215,16)],i;for(i=0;i<6;i++){o.push(lens(300,215,i*Math.PI/3-Math.PI/2,140,46))}o.push(qd([300,360],[290,470],[300,565]));return o.concat(leaf(297,500,-155,120,38),leaf(299,455,-25,120,38))};
ART['ডেইজি']=function(){var o=[ring(300,265,52),ring(300,265,30)],i;for(i=0;i<14;i++){var a=i*2*Math.PI/14;o.push(ell(300+128*Math.cos(a),265+128*Math.sin(a),70,21,a))}o.push(path([300,405],[300,565]));return o.concat(leaf(300,520,-140,100,34))};
ART['জবা']=function(){var o=[ring(300,260,22)],i;for(i=0;i<5;i++){var a=(-90+i*72)*Math.PI/180;o.push(ell(300+85*Math.cos(a),260+85*Math.sin(a),86,66,a))}o.push(path([300,260],[318,190],[350,120]),ring(356,108,12),ring(318,140,7),ring(334,128,7),path([300,400],[300,565]));return o};
ART['ফুলদানি']=function(){var o=[path([250,340],[350,340]),qd([250,340],[130,440],[220,565]),qd([350,340],[470,440],[380,565]),path([220,565],[380,565]),path([300,340],[178,225]),path([300,340],[300,140]),path([300,340],[422,225])];return o.concat(fl5(170,190,1.25),fl5(300,100,1.25),fl5(430,190,1.25))};
var FLW=Object.keys(ART).filter(function(n){return OLD.indexOf(n)<0&&ISL.indexOf(n)<0});
function frond(x,y,d,L,dr,w){var a=d*Math.PI/180,c=Math.cos(a),s=Math.sin(a),k=Math.abs(c),t=[x+L*c,y+L*s+dr*k],m=[x+0.55*L*c,y+0.55*L*s-0.35*L*k],nx=-(t[1]-y),ny=t[0]-x,q=Math.hypot(nx,ny);nx=nx/q*w;ny=ny/q*w;return[join(qd([x,y],[m[0]+nx,m[1]+ny],t),qd(t,[m[0]-nx,m[1]-ny],[x,y])),qd([x,y],m,t)]}
function fan(x,y,d,L,w){var a=d*Math.PI/180;return[lens(x,y,a,L,w),path([x,y],[x+L*Math.cos(a),y+L*Math.sin(a)])]}
function rows(xl0,xr0,y0,xl1,xr1,y1,step,zig){var o=[],y;for(y=y0+step;y<y1;y+=step){var t=(y-y0)/(y1-y0),xl=xl0+(xl1-xl0)*t,xr=xr0+(xr1-xr0)*t;o.push(zig?path([xl,y],[(xl+xr)/2,y+14],[xr,y]):path([xl,y],[xr,y]))}return o}
ART['নারকেল গাছ']=function(){var o=[path([180,545],[470,545]),qd([255,545],[290,400],[310,235]),qd([305,545],[340,400],[342,235]),ring(308,262,13),ring(332,264,13),ring(321,284,13)],i,A=[185,215,248,292,325,355];for(i=0;i<A.length;i++)o=o.concat(frond(326,225,A[i],190,i%2?80:110,26));return o};
ART['খেজুর গাছ']=function(){var o=[path([170,545],[430,545]),path([268,545],[276,215]),path([332,545],[324,215])].concat(rows(268,332,215,276,324,545,30,true)),i,A=[195,222,250,290,318,345];for(i=0;i<A.length;i++)o=o.concat(frond(300,205,A[i],185,70,22));o.push(ell(262,250,13,20,0.2),ell(338,250,13,20,-0.2),ell(300,262,13,20,0),path([262,230],[262,232]));return o};
ART['আম গাছ']=function(){var o=[path([170,545],[430,545]),qd([268,545],[290,450],[262,340]),qd([332,545],[310,450],[338,340]),path([300,345],[240,275]),path([300,345],[300,255]),path([300,345],[360,275]),curve(function(t){var a=t*2*Math.PI,r=1+0.07*Math.cos(9*a);return[300+175*r*Math.cos(a),195+135*r*Math.sin(a)]},140),ell(212,352,16,24,0.3),ell(388,352,16,24,-0.3),path([218,326],[214,328]),path([208,320],[213,330]),path([392,320],[387,330])];o=o.concat(leaf(250,215,-160,55,18),leaf(350,180,-30,55,18),leaf(230,160,-120,55,18),leaf(370,230,-20,55,18),leaf(300,120,-95,55,18));return o};
ART['ঝাউ গাছ']=function(){return[path([300,60],[370,170],[335,170],[410,290],[365,290],[450,410],[150,410],[235,290],[190,290],[265,170],[230,170],[300,60]),box(275,410,50,115),path([140,525],[460,525])]};
ART['কলা গাছ']=function(){var o=[path([170,545],[430,545]),qd([262,545],[280,400],[280,250]),qd([338,545],[320,400],[320,250]),path([320,275],[340,300],[350,345]),path([350,345],[352,350])],i,A=[195,225,255,285,315,345];for(i=0;i<A.length;i++)o=o.concat(frond(300,245,A[i],i%3==1?175:200,i%2?70:100,i%3==1?48:55));for(i=0;i<5;i++){o.push(lens(330+i*14,350,(112-i*11)*Math.PI/180,72,15))}return o};
ART['তাল গাছ']=function(){var o=[path([160,545],[440,545]),path([284,545],[290,195]),path([316,545],[310,195])].concat(rows(284,316,195,290,310,545,34,false)),i,A=[190,222,256,284,316,342,370];for(i=0;i<A.length;i++)o=o.concat(fan(300,185,A[i],i%2?120:150,34));o.push(ring(284,228,20),ring(316,228,20),ring(300,254,20));return o};
var TRE=Object.keys(ART).filter(function(n){return OLD.indexOf(n)<0&&ISL.indexOf(n)<0&&FLW.indexOf(n)<0});
function win(x,y,w,h){return[box(x,y,w,h),path([x+w/2,y],[x+w/2,y+h]),path([x,y+h/2],[x+w,y+h/2])]}
function wave(x0,x1,y,a,n){return curve(function(t){return[x0+(x1-x0)*t,y+a*Math.sin(t*n*Math.PI)]},50)}
ART['কুঁড়েঘর']=function(){var o=[path([70,500],[530,500]),qd([110,300],[230,190],[300,120]),qd([300,120],[370,190],[490,300]),path([110,300],[490,300]),path([160,300],[160,500],[440,500],[440,300]),box(265,370,70,130),ring(322,440,5)],i,y;for(i=0;i<3;i++){y=190+i*40;o.push(path([300-(y-120)*1.05,y],[300+(y-120)*1.05,y]))}return o.concat(win(185,345,55,55),win(360,345,55,55))};
ART['টিনের ঘর']=function(){var o=[path([60,500],[540,500]),path([100,300],[200,170],[400,170],[500,300],[100,300]),path([130,300],[130,500],[470,500],[470,300]),box(270,370,60,130)],i,t;for(i=1;i<10;i++){t=i/10;o.push(path([200+200*t,170],[100+400*t,300]))}return o.concat(win(160,340,70,70),win(370,340,70,70))};
ART['দোতলা বাড়ি']=function(){var o=[path([60,500],[540,500]),path([110,230],[300,105],[490,230],[110,230]),path([140,230],[140,500],[460,500],[460,230]),path([140,365],[460,365]),path([380,158],[380,125],[410,125],[410,177]),box(270,400,60,100),ring(318,452,4)];return o.concat(win(168,262,60,70),win(270,262,60,70),win(372,262,60,70),win(168,400,60,60),win(372,400,60,60),[path([255,365],[255,385],[345,385],[345,365])])};
ART['বহুতল ভবন']=function(){var o=[path([60,520],[540,520]),box(200,80,200,440),box(260,55,80,25),path([300,55],[300,20]),box(270,450,60,70),box(100,290,100,230),box(400,350,100,170)],r,c;for(r=0;r<6;r++)for(c=0;c<3;c++)o.push(box(223+c*59,105+r*58,36,34));for(r=0;r<4;r++)for(c=0;c<2;c++)o.push(box(115+c*42,315+r*50,28,32));for(r=0;r<3;r++)for(c=0;c<2;c++)o.push(box(415+c*42,375+r*45,28,30));return o};
ART['পুকুরসহ গ্রামের বাড়ি']=function(){return[path([60,380],[540,380]),path([100,250],[210,160],[320,250],[100,250]),path([120,250],[120,380],[300,380],[300,250]),box(190,300,40,80),ell(330,470,210,62,0),wave(180,330,462,6,6),wave(300,470,490,6,6),path([468,380],[468,300]),path([492,380],[492,300]),wob(480,252,52,8,6,0)]};
ART['বাংলো']=function(){var o=[path([60,480],[540,480]),path([80,300],[160,190],[440,190],[520,300],[80,300]),path([400,190],[400,150],[432,150],[432,190]),box(130,300,340,180),box(275,370,50,110),path([250,480],[250,490],[350,490],[350,480])],i;for(i=0;i<4;i++)o.push(box([123,203,383,463][i]-0,300,14,180));return o.concat(win(225,345,32,45),win(343,345,32,45))};
var HOM=Object.keys(ART).filter(function(n){return OLD.indexOf(n)<0&&ISL.indexOf(n)<0&&FLW.indexOf(n)<0&&TRE.indexOf(n)<0});
function hull(x0,x1,yt,yb,dp){var m=(x0+x1)/2;return join(qd([x0,yt],[x0+(m-x0)*0.45,yb+dp],[m,yb]),qd([m,yb],[x1-(x1-m)*0.45,yb+dp],[x1,yt]),path([x1,yt],[x0,yt]))}
function fish(x,y,s){return[ell(x,y,45*s,22*s,0),path([x+40*s,y],[x+75*s,y-22*s],[x+75*s,y+22*s],[x+40*s,y]),ring(x-24*s,y-6*s,4*s)]}
ART['পালতোলা নৌকা']=function(){return[hull(100,500,400,495,15),path([300,400],[300,70]),join(qd([300,90],[395,230],[430,385]),path([430,385],[300,385]),path([300,385],[300,90])),join(qd([285,140],[220,260],[170,385]),path([170,385],[285,385]),path([285,385],[285,140])),path([300,70],[345,82],[300,94]),wave(40,560,525,8,10),wave(110,490,556,8,8)]};
ART['ছইওয়ালা দেশি নৌকা']=function(){return[join(qd([60,370],[300,450],[540,370]),qd([540,370],[470,500],[300,505]),qd([300,505],[130,500],[60,370])),join(path([200,403],[200,320]),arc(300,320,100,90,180,360),path([400,320],[400,403])),arc(300,320,60,60,180,360),path([240,320],[240,407]),path([360,320],[360,407]),path([440,395],[520,520]),lens(520,520,60*Math.PI/180,60,16),wave(40,560,545,8,10)]};
ART['মাছ ধরার নৌকা']=function(){var o=[hull(90,470,390,470,20),box(230,310,110,80),box(255,330,28,26),path([420,390],[420,170]),path([420,170],[540,330]),path([420,170],[470,330]),path([420,230],[500,258]),path([420,290],[458,302]),path([540,330],[420,390])];return o.concat(fish(170,540,0.9),fish(430,550,0.8),[wave(40,560,500,7,10)])};
ART['স্টিমার']=function(){var o=[path([60,430],[540,430],[490,505],[110,505],[60,430]),box(130,350,340,80),box(180,290,240,60),box(250,235,100,55),box(285,175,30,60),path([285,195],[315,195]),curve(function(t){return[300+18*Math.sin(t*4*Math.PI),170-110*t]},40),wave(30,570,535,7,12)],i;for(i=0;i<6;i++)o.push(box(148+i*52,375,30,32));for(i=0;i<4;i++)o.push(box(205+i*55,305,30,26));o.push(box(268,250,24,22),box(308,250,24,22));return o};
ART['ডিঙি নৌকা']=function(){return[join(path([100,400],[500,400]),qd([500,400],[420,540],[300,545]),qd([300,545],[180,540],[100,400])),path([135,425],[465,425]),path([230,425],[230,470]),path([370,425],[370,470]),path([185,380],[110,520]),lens(110,520,110*Math.PI/180,55,14),path([415,380],[490,520]),lens(490,520,70*Math.PI/180,55,14),wave(40,560,555,7,10)].map(function(l){return l.map(function(q){return[q[0],q[1]-75]})})};
ART['নদীর নৌকা']=function(){var o=[ring(450,120,45),join(qd([200,365],[300,440],[400,365]),path([400,365],[200,365])),path([300,365],[300,215]),join(path([300,225],[395,360]),path([395,360],[300,360]),path([300,360],[300,225])),qd([120,150],[135,125],[155,150]),qd([155,150],[175,125],[190,150]),qd([220,100],[235,75],[255,100]),qd([255,100],[275,75],[290,100])],i;for(i=0;i<8;i++){var a=i*Math.PI/4;o.push(path([450+58*Math.cos(a),120+58*Math.sin(a)],[450+76*Math.cos(a),120+76*Math.sin(a)]))}o.push(wave(30,570,455,10,8),wave(30,570,490,12,7),wave(30,570,525,10,9),wave(30,570,560,12,8));return o};
var BOT=Object.keys(ART).filter(function(n){return OLD.indexOf(n)<0&&ISL.indexOf(n)<0&&FLW.indexOf(n)<0&&TRE.indexOf(n)<0&&HOM.indexOf(n)<0});
function mir(l){return l.map(function(q){return[600-q[0],q[1]]})}
function sym(a){return a.concat(a.map(mir))}
function hijab(cx,cy,drop){return[arc(cx,cy,58,60,180,360),qd([cx-58,cy],[cx-64,cy+70],[cx-78,cy+drop]),qd([cx+58,cy],[cx+64,cy+70],[cx+78,cy+drop]),qd([cx-78,cy+drop],[cx,cy+drop+22],[cx+78,cy+drop]),ell(cx,cy+8,34,42,0)]}
var BODY=[path([288,166],[288,182]),qd([288,182],[250,186],[226,206]),path([226,206],[188,336]),path([188,336],[216,346]),path([216,346],[250,262]),ell(201,360,13,18,0.28),path([250,262],[243,402]),path([243,402],[300,402]),path([252,402],[255,540]),path([296,402],[296,540]),path([255,540],[238,557],[296,557],[296,540])];
ART['ছেলে']=function(){var h=[arc(300,120,48,48,193.9,-13.9),arc(300,108,48.5,38,180,360),path([251.5,108],[348.5,108])];return sym(BODY).concat(h,[path([300,184],[300,270]),ring(300,200,4),ring(300,224,4),ring(300,248,4)])};
ART['মেয়ে']=function(){var L=[qd([226,228],[212,390],[188,545]),path([226,228],[206,336]),path([206,336],[238,346]),path([248,250],[236,346]),ell(224,362,12,17,0.1)];return hijab(300,125,115).concat(sym(L),[path([188,545],[412,545])])};
ART['বৃদ্ধ']=function(){var h=[arc(300,120,48,48,193.9,140),arc(300,120,48,48,40,-13.9),arc(300,108,48.5,38,180,360),path([251.5,108],[348.5,108]),qd([262,150],[238,235],[300,265]),qd([338,150],[362,235],[300,265])];return sym(BODY.slice(1)).concat(h,[path([300,184],[300,270]),path([402,325],[408,560]),qd([402,325],[404,306],[386,308])])};
ART['বৃদ্ধা']=function(){var L=[qd([222,262],[212,400],[184,545]),path([222,262],[204,338]),path([204,338],[236,348]),path([250,272],[236,348]),ell(222,364,12,17,0.1)];return hijab(300,125,140).concat(sym(L),[path([184,545],[416,545]),path([378,376],[378,388]),ring(378,396,8),ring(378,413,8),ring(378,430,8),ring(378,447,8),ring(378,466,10)])};
ART['কুরআন পাঠ']=function(){var h=[arc(300,125,48,48,193.9,-13.9),arc(300,113,48.5,38,180,360),path([251.5,113],[348.5,113])],L=[path([288,171],[288,187]),qd([288,187],[250,191],[226,211]),path([226,211],[196,310],[222,352]),path([250,262],[238,440]),ell(236,358,14,10,0)];return sym(L).concat(h,[ell(235,480,105,34,0.12),ell(365,480,105,34,-0.12),qd([225,338],[262,312],[300,338]),qd([300,338],[338,312],[375,338]),path([225,338],[228,382],[300,396],[372,382],[375,338]),path([300,338],[300,396]),path([90,525],[510,525])])};
ART['দোয়া']=function(){var h=[arc(300,125,48,48,193.9,-13.9),arc(300,113,48.5,38,180,360),path([251.5,113],[348.5,113])],L=[path([288,171],[288,187]),qd([288,187],[250,191],[226,211]),path([226,211],[205,315],[262,305]),path([250,262],[243,440]),path([243,440],[300,440]),lens(262,305,-112*Math.PI/180,72,30)];return sym(L).concat(h,[ell(235,500,105,34,0.12),ell(365,500,105,34,-0.12),path([90,545],[510,545])])};
ART['সালাত']=function(){var h=[arc(300,120,48,48,193.9,-13.9),arc(300,108,48.5,38,180,360),path([251.5,108],[348.5,108])],L=[path([288,166],[288,182]),qd([288,182],[250,186],[226,206]),path([226,206],[196,300],[268,290]),path([268,310],[236,330],[218,312]),path([250,262],[243,402]),path([243,402],[300,402]),path([252,402],[255,540]),path([296,402],[296,540]),path([255,540],[238,557],[296,557],[296,540])];return sym(L).concat(h,[ell(300,292,34,12,0),path([300,184],[300,270])])};
ART['সিজদা']=function(){return[ring(145,495,30),path([172,468],[186,432]),qd([185,430],[300,340],[405,310]),qd([405,310],[450,320],[455,355]),path([455,355],[490,500]),path([490,500],[545,500],[565,515],[565,526]),path([565,526],[430,526],[420,505]),path([420,505],[385,385]),qd([385,385],[300,430],[215,480]),path([215,480],[190,470]),lens(212,452,70*Math.PI/180,75,24),ell(242,520,26,6,0),path([60,526],[540,526])]};
var PPL=Object.keys(ART).filter(function(n){return OLD.indexOf(n)<0&&ISL.indexOf(n)<0&&FLW.indexOf(n)<0&&TRE.indexOf(n)<0&&HOM.indexOf(n)<0&&BOT.indexOf(n)<0});

var tb=$('tb'),te=$('te'),btn=te.cloneNode(false);
btn.id='ta';btn.textContent='আর্ট';btn.className='';
te.parentNode.insertBefore(btn,te.nextSibling);
var bar=document.createElement('div');bar.className='row';bar.style.display='none';
tb.parentNode.parentNode.insertBefore(bar,$('set'));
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
function catNames(){return ART_CAT==='ইসলামিক'?ISL:ART_CAT==='ফুল'?FLW:ART_CAT==='গাছ'?TRE:ART_CAT==='ঘরবাড়ি'?HOM:ART_CAT==='নৌকা'?BOT:ART_CAT==='মানুষ'?PPL:OLD}
function fillBar(){
bar.innerHTML='';
['সব একসাথে'].concat(catNames()).forEach(function(n){var b=document.createElement('button');b.textContent=n;b.onclick=function(){ART_PICK=n;drawArt()};bar.appendChild(b)});
Array.prototype.forEach.call(cbar.children,function(b){b.className=b.textContent===ART_CAT?'p':''});
}
['আকার','ইসলামিক','ফুল','গাছ','ঘরবাড়ি','নৌকা','মানুষ'].forEach(function(c){var b=document.createElement('button');b.textContent=c;b.onclick=function(){ART_CAT=c;ART_PICK='সব একসাথে';fillBar();drawArt()};cbar.appendChild(b)});
fillBar();
render=function(bn,fn,txt){if(ART_ON){drawArt()}else{oldRender(bn,fn,txt)}};
function mode(on){
ART_ON=on;
$('pg').style.display=on?'none':'';$('sel').style.display='none';
bar.style.display=on?'flex':'none';cbar.style.display=on?'flex':'none';
$('txt').style.display=on?'none':'';
btn.className=on?'p':'';
if(on){tb.className='';te.className='';drawArt()}
}
btn.onclick=function(){mode(true)};
[tb,te].forEach(function(b){b.addEventListener('click',function(){mode(false);ui();draw()})});
})();
