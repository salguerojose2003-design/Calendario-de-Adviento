const buscar = selector => document.querySelector(selector);
const ventana = buscar("dialog");
const clave = "nuestro-diciembre-" + anio;
const ganados=new Set();
try {
  if(!vistaPrevia) JSON.parse(localStorage.getItem(clave+"-premios")||"[]").forEach(d=>ganados.add(d));
} catch {}
const abiertos = new Set();
try {
  if (!vistaPrevia) JSON.parse(localStorage.getItem(clave) || "[]").forEach(d => abiertos.add(d));
} catch {} // El navegador puede bloquear el almacenamiento local.

buscar("#dedicatoria").textContent = para;
buscar("#firma").textContent = "Con amor, " + de + " ♥";
const colores = "rgpsgr" + "sgpsrg" + "prsgps" + "gsprsg";
const reloj = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "America/Caracas", year:"numeric", month:"2-digit", day:"2-digit"
});
function disponible(dia) {
  return vistaPrevia || reloj.format(Date.now()) >= anio + "-12-" + String(dia).padStart(2,"0");
}
function actualizar() {
  const hoy = reloj.format(Date.now());
  if (actualizar.anterior === hoy + abiertos.size) return;
  actualizar.anterior = hoy + abiertos.size;
  document.querySelectorAll("main button").forEach((boton, i) => {
    const dia = i + 1;
    const estado = !disponible(dia) ? "cerrada" : abiertos.has(dia) ? "abierta" : "disponible";
    boton.dataset.estado = estado;
    boton.setAttribute("aria-label", "Día " + dia + ", " + estado);
  });
  buscar("progress").value = abiertos.size;
  buscar("#cuenta").textContent = vistaPrevia ? "Vista previa" : abiertos.size + " de 24 abiertas";
}
function abrir(i, repetir=false) {
  const dia = i + 1;
  const lista = disponible(dia);
  const [titulo, texto] = lista ? (adaptados[dia] || regalos[i]) : [
    "Un poquito de paciencia…", "Esta sorpresa se abre el " + dia + " de diciembre de " + anio + ". ♥"
  ];
  const juego=buscar("#juego"), premio=buscar("#premio"), extra=buscar("#extra");
  const jugando=lista && (repetir || !ganados.has(dia));
  juego.hidden=!jugando;
  premio.hidden=extra.hidden=!lista || jugando;
  for(const zona of [juego,premio,extra]) zona.replaceChildren();
  if (lista && !jugando) {
    abiertos.add(dia);
    if (!vistaPrevia) {
      try { localStorage.setItem(clave, JSON.stringify([...abiertos])); } catch {}
    }
  }
  actualizar();
  buscar("#adorno").innerHTML = ilustracion(dias[i][2]-1);
  buscar("#fecha").textContent = dia + " de diciembre";
  buscar("#titulo").textContent = titulo;
  buscar("#mensaje").textContent = texto;
  const imagen = buscar("dialog img");
  imagen.hidden = true;
  imagen.onload = () => imagen.hidden = false;
  const foto=dias[i][4] || regalos[i][2];
  if (lista && !jugando && foto) imagen.src = foto;
  else imagen.removeAttribute("src");
  ventana.classList.toggle("regalo",lista && !jugando);
  ventana.classList.toggle("final",lista && !jugando && dia===24);
  ventana.classList.toggle("jugando",jugando);
  if(jugando) jugar(i,()=>{
    ganados.add(dia);
    try { if(!vistaPrevia) localStorage.setItem(clave+"-premios",JSON.stringify([...ganados])); }catch{}
    abrir(i);
  });
  else if(lista){
    fondo(i,premio);
    extra.className=dia===10?"respiro":"dia"+dia;
    sorpresa(dia,extra);
  }
  if(!ventana.open) ventana.showModal();
  ventana.scrollTop = 0;
}
regalos.forEach((_, i) => {
  const boton = document.createElement("button");
  boton.className = colores[i];
  boton.innerHTML = '<span>' + (i+1) + '</span>' + ilustracion(i) +
    '<svg class="candado" viewBox="0 0 20 22" aria-hidden="true"><path d="M5 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2"/><rect x="2" y="9" width="16" height="12" rx="3" fill="currentColor"/></svg>';
  const marco = document.createElement("div");
  marco.className = "marco";
  const portadaDia = new Image();
  portadaDia.onload = () => {
    portadas.set(i, portadaDia.getAttribute("src"));
    boton.classList.add("con-foto");
    boton.querySelector("svg").remove();
    boton.prepend(portadaDia);
  };
  portadaDia.alt = "";
  portadaDia.src = "canva/" + (i+1) + ".png";
  marco.append(boton);
  buscar("main").append(marco);
  boton.onpointermove = evento => {
    if (evento.pointerType !== "mouse") return;
    const r = marco.getBoundingClientRect();
    boton.style.setProperty("--x", (0.5 - (evento.clientY-r.top)/r.height)*18 + "deg");
    boton.style.setProperty("--y", ((evento.clientX-r.left)/r.width - 0.5)*18 + "deg");
  };
  boton.onclick = () => abrir(i);
});
buscar("#volver").onclick = buscar("#cerrar").onclick = () => ventana.close();
ventana.onclick = e => {
  if (e.target !== ventana) return;
  const r = ventana.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) ventana.close();
};
const visor = buscar("#visor");
visor.querySelector("button").onclick = () => visor.close();
visor.onclick = e => {
  if(e.target === visor) visor.close();
};
function collage() {
  buscar(".recuerdos").replaceChildren(...[6,2].map((id,i)=>{
    const postal = document.createElement("div");
    const boton = document.createElement("button");
    const papel = document.createElement("span");
    papel.innerHTML = ilustracion(id);
    boton.append(papel);
    postal.append(boton);
    boton.disabled = true;
    boton.setAttribute("aria-haspopup","dialog");
    boton.setAttribute("aria-label","Ampliar foto "+(i+1));
    if (polaroids[i]) {
      const foto = new Image();
      foto.alt = i ? "Juntos en el sofá junto al árbol de Navidad" : "Compartiendo chocolate caliente en Navidad";
      foto.onload = () => {
        papel.replaceChildren(foto);
        boton.disabled = false;
      };
      boton.onclick = () => {
        const ampliada = visor.querySelector("img");
        ampliada.src = foto.src;
        ampliada.alt = foto.alt;
        visor.showModal();
      };
      foto.src = polaroids[i];
    }
    return postal;
  }));
}
collage();
const luces = buscar(".luces");
for(let i=0;i<19;i++){
  const luz = document.createElement("i");
  luz.style.top = 14*Math.sin(Math.PI*i/18)+"px";
  luz.style.animationDelay = -i*.38+"s";
  luces.append(luz);
}
const revelar = new IntersectionObserver(entradas=>{
  for (const e of entradas) if(e.isIntersecting){
    e.target.classList.add("visible");
    revelar.unobserve(e.target);
  }
});
document.querySelectorAll(".marco,footer").forEach((el,i)=>{
  el.style.setProperty("--espera",i%3*65+"ms");
  revelar.observe(el);
});
const suave = matchMedia("(prefers-reduced-motion: no-preference)");
addEventListener("scroll",()=>{
  if(suave.matches) buscar("header").style.setProperty("--viaje",Math.min(scrollY,350)*.12+"px");
},{passive:true});
actualizar();
setInterval(actualizar, 1000);




function fondo(i,zona){
  const [, ,numero,frase,,archivo]=dias[i];
  const ruta=archivo || descargas[i];
  const esImagen=ruta && /\.(png|webp|jpe?g)$/i.test(ruta);
  const lienzo=document.createElement("canvas");
  lienzo.width=1080;lienzo.height=1920;
  const c=lienzo.getContext("2d");
  const base=["#942038","#125348","#233d57","#763354","#225965","#a13a35"][i%6];
  c.fillStyle=base;c.fillRect(0,0,1080,1920);
  c.fillStyle="#ffe4a0";c.textAlign="center";
  for(let k=1;k<=95;k++){
    const x=(k*337+i*43)%1080,y=(k*719+i*29)%1920;
    if(y>580&&y<1350&&x>130&&x<950)continue;
    c.font=(18+k%5*7)+"px Georgia";c.fillText(k%3?"·":"✦",x,y);
  }
  c.font="italic 78px Georgia";c.fillText(frase,540,1220,930);
  c.font="40px Georgia";c.fillText("♥   "+String(i+1).padStart(2,"0")+"   ·   DICIEMBRE   ♥",540,1320);
  for(let k=0;k<3;k++){
    c.fillStyle=["#ffffff40","#fff3dc99","#fff3dc"][k];
    c.beginPath();c.moveTo(0,1920);
    for(let x=0;x<=1080;x+=10)c.lineTo(x,1610+k*84+65*Math.sin(x/212+i+k*2));
    c.lineTo(1080,1920);c.fill();
  }
  const guardar=document.createElement("a");
  guardar.textContent=archivo?"Descargar regalo":"Guardar fondo";
  guardar.download=archivo?archivo.split("/").pop():"diciembre-"+(i+1)+".png";
  if(archivo)guardar.href=archivo;
  const dibujo=new Image();
  dibujo.onload=()=>{
    c.drawImage(dibujo,180,540,720,552);
    if(!archivo && lienzo.parentNode)guardar.href=lienzo.toDataURL();
  };
  dibujo.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(dibujoOriginal(numero-1).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="720" height="552" color="#ffe4a0" '));
  const repetir=document.createElement("button");
  repetir.textContent="Volver a jugar";
  repetir.onclick=()=>abrir(i,true);
  zona.append(lienzo,guardar,repetir);
  if(esImagen){
    guardar.hidden=true;
    lienzo.hidden=true;
    const vista=new Image();
    const tipo=ruta.startsWith("postales/")?"postal":"fondo";
    vista.alt=(tipo==="postal"?"Postal":"Fondo")+" del día "+(i+1);
    vista.onerror=()=>{
      lienzo.hidden=guardar.hidden=false;
    };
    vista.onload=()=>{
      const ampliar=document.createElement("button");
      ampliar.className="ampliar";
      ampliar.setAttribute("aria-label","Ampliar "+tipo);
      ampliar.setAttribute("aria-haspopup","dialog");
      ampliar.append(vista);
      ampliar.onclick=()=>{
        const grande=visor.querySelector("img");
        grande.src=vista.src;
        grande.alt=vista.alt;
        visor.showModal();
      };
      lienzo.replaceWith(ampliar);
      guardar.hidden=false;
      guardar.href=ruta;
      guardar.download=ruta.split("/").pop();
      guardar.textContent="Descargar "+tipo;
      if(location.protocol==="file:"){
        guardar.target="_blank";
        guardar.rel="noopener";
        guardar.textContent="Abrir "+tipo+" para guardar";
      }
    };
    vista.src=ruta;
  }
}
const portada=buscar("#intro");
const cajaIntro=buscar("#caja");
const nevada=buscar("#nevada");
function nevar(){
  if(!suave.matches || nevada.childElementCount) return;
  const cantidad=innerWidth<760?28:52;
  const fragmento=document.createDocumentFragment();
  for(let i=0;i<cantidad;i++){
    const copo=document.createElement("i");
    const grande=i%6===0;
    const medida=grande?13+Math.random()*7:3+Math.random()*5;
    const tiempo=6+Math.random()*9;
    copo.textContent=grande?"❄":"";
    copo.style.cssText="left:"+((i+Math.random())*100/cantidad)+"%;--tam:"+medida+"px;--brisa:"+(Math.random()*64-32)+"px;--dur:"+tiempo+"s;--demora:"+(i<9?Math.random()*.7:Math.random()*5)+"s";
    fragmento.append(copo);
  }
  nevada.append(fragmento);
}
suave.addEventListener("change",()=>{
  if(!suave.matches) nevada.replaceChildren();
  else if(portada.hidden) nevar();
});
const copos=document.createElement("div");
copos.className="destellos";
copos.setAttribute("aria-hidden","true");
for(let i=0;i<32;i++){
  const estrella=document.createElement("i");
  estrella.textContent=i%4?"·":"✦";
  estrella.style.cssText="left:"+((i*37)%99)+"%;top:0;font-size:"+(10+i%5*3)+"px;animation-duration:"+(9+i%7)+"s;animation-delay:-"+(i*2.73)+"s";
  copos.append(estrella);
}
portada.prepend(copos);
portada.hidden=false;
buscar("header").inert=true;
buscar("main").inert=true;
function entrar(){
  nevar();
  portada.hidden=true;
  buscar("header").inert=false;
  buscar("main").inert=false;
  buscar("#reiniciar").hidden=false;
  document.body.classList.add("inicio");
}
buscar("#saltar").onclick=entrar;
buscar("#reiniciar").onclick=()=>{
  if(!confirm("¿Borrar las aperturas y los premios desbloqueados de este calendario en este navegador? Tendrás que volver a jugar. Tus deseos se conservarán. Esta acción no se puede deshacer.")) return;
  try {
    if(!vistaPrevia){
      localStorage.removeItem(clave);
      localStorage.removeItem(clave+"-premios");
    }
  } catch {
    buscar("#aviso").textContent="No se pudo borrar el progreso guardado en este navegador.";
    return;
  }
  abiertos.clear();
  ganados.clear();
  actualizar.anterior=null;
  actualizar();
  buscar("#aviso").textContent=vistaPrevia?"Vista previa reiniciada.":"Progreso reiniciado. ♥";
};
cajaIntro.onclick=buscar("#entrar").onclick=()=>{
  if(portada.classList.contains("abrir")) return;
  nevar();
  portada.classList.add("abrir");
  setTimeout(entrar,suave.matches?1050:0);
};
