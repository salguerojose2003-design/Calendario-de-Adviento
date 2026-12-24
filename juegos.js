// Cada línea corresponde a un día. Podés intercambiar los tipos de juego.
// Después de la frase podés añadir una foto y un archivo para descargar.
// Ejemplo: ["busca","Correo de Navidad",1,"Amor","fotos/01.jpg","premios/01.png"],
// El número elige una ilustración del calendario, del 1 al 24.
const dias = [
 ["busca","Correo de Navidad",1,"Un beso en cada sobre"],
 ["gira","Cacao al derecho",2,"Chocolatito"],
 ["arma","Pino de bolsillo",3,"Mi lugar favorito sos vos"],
 ["pares","Medias perdidas",4,"Dulces sueños, Mi cielo"],
 ["ritmo","Campanitas",5,"Mi canción favorita"],
 ["atrapa","Lluvia de galletas",6,"Chocolatito"],
 ["luces","Ventanas de diciembre",7,"Siempre hay luz para vos"],
 ["orden","Copos en fila",8,"Tu risa es mi invierno favorito"],
 ["pares","Taller de Santa",9,"Gatito"],
 ["arma","Un lazo de seda",10,"Respirá, Amor"],
 ["busca","Luz de Nochebuena",11,"Sos mi lucecita"],
 ["atrapa","Besos de nieve",12,"Un millón de besos"],
 ["gira","Bastones de azúcar",13,"Mi dulce favorito"],
 ["arma","Amigo de nieve",14,"Acá estoy, Mi cielo"],
 ["ritmo","Villancico",15,"Amor"],
 ["orden","Reparto de regalos",16,"Ya llegó mi alegría"],
 ["busca","Bolitas escondidas",17,"Gatito"],
 ["pares","Café de Navidad",18,"Buenos días, Gatito"],
 ["luces","Estrellas de invierno",19,"Mi deseo sos vos"],
 ["gira","Chimenea de Santa",20,"Chocolatito"],
 ["orden","Bosque nevado",21,"Nuestro pedacito de cielo"],
 ["atrapa","Galletitas al vuelo",22,"Me encanta tu voz"],
 ["ritmo","Serenata de diciembre",23,"Una noche más"],
 ["luces","Árbol de Nochebuena",24,"Te elegiría los 24 días"]
];
function mezclar(lista){
  for(let i=lista.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [lista[i],lista[j]]=[lista[j],lista[i]];
  }
  return lista;
}
function jugar(i, ganar){
  const [tipo,nombre,num]=dias[i], id=num-1;
  const area=buscar("#juego");
  area.replaceChildren();
  area.className="modo-"+tipo;
  buscar("#titulo").textContent=nombre;
  const guias={
    busca:"Encontrá las tres figuras iguales al modelo.",
    gira:"Tocá las figuras para girarlas hasta ponerlas de pie.",
    arma:"Tocá dos piezas para intercambiarlas y armar el dibujo.",
    pares:"Destapá las fichas y juntá las tres parejas.",
    ritmo:"Tocá las campanas en el orden indicado.",
    atrapa:"Atrapá cuatro figuras cuando aparezcan. Sin apuro.",
    luces:"Tocá cada luz apagada para encenderla.",
    orden:"Tocá los números del 1 al 6, en orden."
  };
  buscar("#mensaje").textContent=guias[tipo];
  const pista=document.createElement("output");
  const tablero=document.createElement("div");
  area.append(pista,tablero);
  let puntos=0, listo=false;
  const mostrar=t=>pista.textContent=t;
  function avanzar(meta){
    mostrar(++puntos+" de "+meta+"  ♥");
    if(puntos===meta){
      listo=true;
      mostrar("¡Lo lograste! ✦");
      area.classList.add("ganado");
      setTimeout(()=>{if(pista.isConnected && ventana.open) ganar()},650);
    }
  }
  function ficha(html,alTocar){
    const b=document.createElement("button");
    b.innerHTML=html;
    b.setAttribute("aria-label","Ficha "+(tablero.children.length+1));
    b.onclick=()=>{if(!listo) alTocar(b)};
    tablero.append(b);
    return b;
  }
  const icono=ilustracion(id);
  if(tipo==="busca"){
    const otros=mezclar(dias.map((_,n)=>n).filter(n=>n!==id));
    const modelos=[id,otros.pop(),otros.pop()];
    function nivel(k){
      listo=false;
      puntos=0;
      tablero.replaceChildren();
      const modelo=modelos[k];
      const total=k+2;
      const estado=()=>mostrar("Nivel "+(k+1)+" de 3 · "+puntos+" de "+total);
      buscar("#adorno").innerHTML=ilustracion(modelo);
      buscar("#mensaje").textContent="Tocá todas las figuras iguales a la de arriba.";
      estado();
      const opciones=mezclar([...Array(total).fill(modelo),...mezclar(otros).slice(0,[6,9,12][k]-total)]);
      tablero.style.gridTemplateColumns=k===2?"repeat(4,1fr)":"repeat(3,1fr)";
      opciones.forEach(n=>ficha(ilustracion(n),b=>{
        b.disabled=true;
        if(n!==modelo)return;
        b.classList.add("bien");
        if(k===2 && puntos===total-1){avanzar(total);return}
        puntos++;
        estado();
        if(puntos===total){
          listo=true;
          mostrar("¡Nivel "+(k+1)+" listo! ♥");
          setTimeout(()=>{if(pista.isConnected && ventana.open)nivel(k+1)},600);
        }
      }));
    }
    nivel(0);
  }else if(tipo==="gira"){
    [1,3,2].forEach(v=> {
      const b=ficha(icono,b=>{
        v=(v+1)%4;
        if(!v){b.disabled=true;avanzar(3)}
        b.firstChild.style.rotate=v*90+"deg";
      });
      b.firstChild.style.rotate=v*90+"deg";
    });
  }else if(tipo==="arma"){
    let seleccion;
    const partes=mezclar([0,1,2,3]);
    if(partes.every((v,k)=>v===k))partes.reverse();
    function pintar(){
      [...tablero.children].forEach((b,k)=>{
        const ancho=icono.includes("portada")?46:60;
        b.innerHTML=icono.replace("-60 -46 120 92",(partes[k]%2*ancho-ancho)+" "+(partes[k]<2?-46:0)+" "+ancho+" 46");
        b.classList.toggle("seleccion",k===seleccion);
        b.setAttribute("aria-label","Pieza "+(partes[k]+1)+" en posición "+(k+1));
      });
    }
    partes.forEach((_,k)=>ficha("",()=>{
      if(seleccion===undefined)seleccion=k;
      else {
        [partes[k],partes[seleccion]]=[partes[seleccion],partes[k]];
        seleccion=undefined;
        if(partes.every((v,n)=>v===n)) avanzar(1);
      }
      pintar();
    }));
    pintar();
  }else if(tipo==="pares"){
    let previa,espera=false;
    const set=[id,2,13];
    mezclar([...set,...set]).forEach(n=>ficha("✦",b=>{
      if(espera||b===previa)return;
      b.innerHTML=ilustracion(n);
      if(!previa){b.dataset.par=String(n);previa=b;return}
      if(previa.dataset.par===String(n)){
        b.disabled=previa.disabled=true; previa=null;avanzar(3);
      }else{
        espera=true;
        setTimeout(()=>{previa.textContent=b.textContent="✦";previa=null;espera=false},720);
      }
    }));
  }else if(tipo==="ritmo"){
    const notas=mezclar([1,2,3]);notas.push(notas[0]);
    const guia=()=>mostrar(notas.map((v,k)=>k<puntos?"♥":v).join("  ·  "));
    guia();
    [1,2,3].forEach(n=>ficha("🔔 "+n,b=>{
      if(window.AudioContext){
        const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();
        o.frequency.value=[0,523,659,784][n];g.gain.value=.09;
        g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.65);
        o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.7);o.onended=()=>a.close();
      }
      if(notas[puntos]===n)avanzar(4);
      if(!listo)guia();
    }).setAttribute("aria-label","Campana "+n));
  }else if(tipo==="atrapa"){
    let anterior=-1;
    function saltar(){
      const n=(anterior+1+Math.floor(Math.random()*8))%9;
      [...tablero.children].forEach((b,k)=>{b.disabled=k!==n;b.innerHTML=k===n?icono:"·"});
      anterior=n;
    }
    for(let k=0;k<9;k++)ficha("",()=>{avanzar(4);if(!listo)saltar()});
    saltar();
  }else if(tipo==="luces"){
    const total=i===23?10:6;
    for(let k=0;k<total;k++)ficha("✦",b=>{b.disabled=true;avanzar(total)});
  }else if(tipo==="orden"){
    mezclar([1,2,3,4,5,6]).forEach(n=>ficha(icono+"<b>"+n+"</b>",b=>{
      if(n===puntos+1){b.disabled=true;avanzar(6)}
      else mostrar("Ahora el "+(puntos+1));
    }).setAttribute("aria-label",String(n)));
  }
}


