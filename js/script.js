var P=[
["Ignite V155 Ultra Slim Matte Black 15.500 Puffs – 5 Unidades","","Ignite",274.95,429.90],
["Ignite V-55 Ultra Thin 5.500 Puffs – 5 Unidades","","Ignite",329.50,432.80],
["Elfbar GH 23.000 Puffs – 5 Unidades","","Elfbar",249.90,399.90],
["Elfbar Ice 40k 40.000 Puffs – 5 Unidades","","Elfbar",349.90,559.90],
["Elfbar TE 30.000 Puffs – 5 Unidades","","Elfbar",304.90,407.00],
["Ignite V-Sweet 40.000 Puffs – 5 Unidades","","Ignite",449.90,710.90],
["Ignite V-Sweet 40.000 Puffs – 5 Unidades","","Ignite",249.90,399.90],
["Ignite V80 8.000 Puffs – 5 Unidades","","Ignite",219.90,351.90],
["Elfbar Bc Pro 45k 45.000 Puffs – 5 Unidades","","Elfbar",429.90,687.90],
["Elfbar Trio 40K 40.000 Puffs Original 3 Sabores – 5 Unidades","","Elfbar",364.90,583.80],
["Ignite V400 Mix 40.000 Puffs – 5 Unidades","","Ignite",359.90,575.80],
["Ignite V50 5.000 Puffs – 5 Unidades","","Ignite",199.90,319.90]];
var cats=["Todos"].concat(P.map(function(p){return p[2]}).filter(function(c,i,a){return a.indexOf(c)===i}));
var cur="Todos",Q={},$=function(i){return document.getElementById(i)};
function r(v){return "R$ "+v.toFixed(2).replace(".",",").replace(/\B(?=(\d{3})+,)/g,".")}

/* Espaços de imagem */
function saveImg(k,v){try{if(v)localStorage.setItem("img:"+k,v);else localStorage.removeItem("img:"+k)}catch(e){}}
function setSlot(el,url){el.style.backgroundImage=url?'url("'+url+'")':"";el.classList.toggle("has",!!url)}
function bindSlot(el){
var k=el.getAttribute("data-slot"),inp=el.querySelector("input");
try{var s=localStorage.getItem("img:"+k);if(s)setSlot(el,s)}catch(e){}
inp.onchange=function(){var f=inp.files[0];if(!f)return;var fr=new FileReader();
fr.onload=function(){var im=new Image();im.onload=function(){var m=900,sc=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement("canvas");
c.width=im.width*sc;c.height=im.height*sc;c.getContext("2d").drawImage(im,0,0,c.width,c.height);
var u=c.toDataURL("image/jpeg",.82);setSlot(el,u);saveImg(k,u)};im.src=fr.result};fr.readAsDataURL(f)};
el.querySelector(".rm").onclick=function(e){e.preventDefault();e.stopPropagation();setSlot(el,"");saveImg(k,"");inp.value=""}}

/* Catálogo */
function draw(){
var t=$("tabs");t.innerHTML="";
cats.forEach(function(c){var b=document.createElement("button");b.className="tab";b.textContent=c;b.setAttribute("aria-pressed",c===cur);b.onclick=function(){cur=c;draw()};t.appendChild(b)});
var g=$("grid");g.innerHTML="";
P.forEach(function(p,i){if(cur!=="Todos"&&p[2]!==cur)return;
var off=Math.round((1-p[3]/p[4])*100),d=document.createElement("div");d.className="card";
d.innerHTML='<div class="slot" data-slot="p'+i+'"><span class="off">-'+off+'%</span><span class="ph">Adicionar imagem<br>'+p[0]+'</span><input type="file" accept="image/*" aria-label="Imagem de '+p[0]+'"><button class="rm" type="button">Remover</button></div><div class="body"><h3>'+p[0]+'</h3><span class="pack">'+p[1]+'</span><span class="old">'+r(p[4])+'</span><span class="price">'+r(p[3])+'</span><span class="pix">ou '+r(p[3]*.95)+' no Pix</span><div class="qty"><button aria-label="Diminuir">−</button><output>'+(Q[i]||0)+'</output><button aria-label="Aumentar">+</button></div></div>';
var o=d.querySelector("output"),bs=d.querySelectorAll(".qty button");
bs[0].onclick=function(){if(Q[i]>0){Q[i]--;o.textContent=Q[i]||0;calc()}};
bs[1].onclick=function(){Q[i]=(Q[i]||0)+1;o.textContent=Q[i];calc()};
g.appendChild(d);bindSlot(d.querySelector(".slot"))})}

/* Carrinho com desconto progressivo */
var T=[[2000,.15],[1000,.10],[500,.05]];
function calc(){
var n=0,sub=0,L=$("lines");L.innerHTML="";
P.forEach(function(p,i){var q=Q[i]||0;if(!q)return;n+=q;sub+=q*p[3];
var d=document.createElement("div");d.className="line";d.innerHTML="<span>"+q+" × "+p[0]+"</span><span>"+r(q*p[3])+"</span>";L.appendChild(d)});
if(!n)L.innerHTML='<p style="color:var(--mut)">Seu pedido está vazio. Adicione caixas na lista de ofertas.</p>';
var pc=0;for(var k=0;k<T.length;k++){if(sub>=T[k][0]){pc=T[k][1];break}}
var disc=sub*pc,after=sub-disc,pix=after*.05,tot=after-pix;
var nx=null;for(var j=T.length-1;j>=0;j--){if(sub<T[j][0]){nx=T[j];break}}
$("tiermsg").textContent=nx?"Faltam "+r(nx[0]-sub)+" para "+Math.round(nx[1]*100)+"% de desconto extra.":"Você chegou ao desconto máximo de 15%.";
$("bar").style.width=Math.min(100,sub/2000*100)+"%";
$("dl").textContent="Desconto por volume ("+Math.round(pc*100)+"%)";
$("t1").textContent=r(sub);$("t2").textContent="− "+r(disc);$("t3").textContent="− "+r(pix);$("t4").textContent=r(tot);
$("n").textContent=n;$("sub").textContent=r(after);window._order={n:n,tot:tot}}
$("open").onclick=function(){$("drawer").classList.add("open")};
$("close").onclick=function(){$("drawer").classList.remove("open")};
$("send").onclick=function(){var s="Olá! Quero fechar este pedido da Black Friday:%0A";
P.forEach(function(p,i){if(Q[i])s+=Q[i]+" x "+encodeURIComponent(p[0])+"%0A"});
s+="Total no Pix: "+encodeURIComponent(r(window._order.tot));
if(!window._order.n){alert("Adicione ao menos uma caixa ao pedido.");return}
window.open("https://wa.me/5500000000000?text="+s,"_blank")};

/* Contagem regressiva: fim da Black Friday (27/11/2026 23:59:59, Brasília) */
var END=new Date("2026-12-11T23:59:59-03:00").getTime();
function tick(){var x=END-Date.now();
if(x<=0){$("clocktxt").textContent="A Black Friday terminou. Fale com um vendedor para condições especiais.";x=0}
var z=function(v){return String(v).padStart(2,"0")};
$("d").textContent=z(Math.floor(x/864e5));$("h").textContent=z(Math.floor(x%864e5/36e5));
$("m").textContent=z(Math.floor(x%36e5/6e4));$("s").textContent=z(Math.floor(x%6e4/1e3))}
tick();setInterval(tick,1000);
document.querySelectorAll(".hero .slot,.band .slot").forEach(bindSlot);
draw();calc();
