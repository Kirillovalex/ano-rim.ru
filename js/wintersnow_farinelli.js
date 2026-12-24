let a=50;
let b=new Array("#b9dff5","#7fc7ff","#7fb1ff","#7fc7ff","#b9dff5");
let c=new Array("Times");
let d="&#10052;";
let e=0.4;
let f=40;
let g=10;
let h=1;
let k=1;
let m=new Array();
let n;
let o;
let p;
let q=0;
let r=new Array();
let s=new Array();
let t=new Array();
function u(A){let x=Math.floor(A*Math.random());return x;}
function v(){let y=new Date().getMonth();if(y!==11&&y!==0&&y!==1){return;}n=document.documentElement.clientHeight+50;o=document.body.clientWidth-15;let z=f-g;for(let j=0;j<=a;j++){s[j]=0;t[j]=Math.random()*15;r[j]=0.03+Math.random()/10;m[j]=document.getElementById("s"+j);m[j].style.fontFamily=c[u(c.length)];m[j].size=u(z)+g;m[j].style.fontSize=m[j].size+'px';m[j].style.color=b[u(b.length)];m[j].style.zIndex=1000;m[j].sink=e*m[j].size/5;if(h==1){m[j].posx=u(o-m[j].size);}if(h==2){m[j].posx=u(o/2-m[j].size);}if(h==3){m[j].posx=u(o/2-m[j].size)+o/4;}if(h==4){m[j].posx=u(o/2-m[j].size)+o/2;}m[j].posy=u(2*n-n-2*m[j].size);m[j].style.left=m[j].posx+'px';m[j].style.top=m[j].posy+'px';}w();}
function w(){for(let j=0;j<=a;j++){s[j]+=r[j];m[j].posy+=m[j].sink;if(k===1){m[j].style.left=m[j].posx+t[j]*Math.sin(s[j])+'px';}else{m[j].style.left=m[j].posx+'px';}m[j].style.top=m[j].posy+'px';if(m[j].posy>=n-2*m[j].size||parseInt(m[j].style.left)>(o-3*t[j])){if(h==1){m[j].posx=u(o-m[j].size);}if(h==2){m[j].posx=u(o/2-m[j].size);}if(h==3){m[j].posx=u(o/2-m[j].size)+o/4;}if(h==4){m[j].posx=u(o/2-m[j].size)+o/2;}m[j].posy=0;}}let p=setTimeout(w,50);}
for(let j=0;j<=a;j++){document.body.insertAdjacentHTML("beforeend","<span id='s"+j+"' style='pointer-events:none;user-select:none;position:fixed;top:-"+f+"'>"+d+"</span>");}
document.addEventListener('DOMContentLoaded',v);