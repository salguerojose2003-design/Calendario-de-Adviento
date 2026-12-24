// Dedicatorias que acompañan a las postales y fondos. Los demás días usan regalos.js.
const adaptados = {
  1:["Empieza diciembre","Amor, quería regalarte algo que durara más que el ratito de quitarle el papel. Así que aquí van 24 maneras de decirte que te quiero."],
  2:["Chocolate para dos","Chocolatito, me encanta imaginar cómo se nos enfriaría el chocolate por quedarnos hablando de cualquier cosa."],
  4:["Para dormir bonito","Gatito, ojalá esta noche descanses como estos dos, bien abrigadito y con un sueño bonito."],
  6:["Un recuerdo de bolsillo","Mi cielo, hice un fondo para tu pantalla. Así te dejo un pedacito de diciembre todo el año."],
  7:["Luces para ti","Amor, me gusta pensar que, entre todas esas lucecitas, hay una que se enciende cada vez que me hacés sonreír."],
  9:["Mi mejor pareja","Gatito, viendo Steven Universe pensé en las fusiones. Si pudiéramos hacer una, seguro tendría tu risa y mi costumbre de mandarte mil mensajes seguidos."],
  10:["Un respiro","Mi cielo, cuando el día pese demasiado, acordate de que conmigo también podés quedarte en silencio."],
  11:["Una luz en diciembre","Amor, hay días en los que basta un mensaje tuyo para que todo se sienta más bonito."],
  12:["Doce besitos","Gatito, ya vamos por la mitad. Esta postal lleva doce besitos escondidos y uno más por si perdí la cuenta."],
  13:["Algo dulce","Chocolatito, así me imagino nuestra cocina en Navidad. Harina por todas partes y vos robándote las galletas antes de que se enfríen."],
  14:["Aquí estoy","Mi cielo, incluso cuando no encontrás las palabras, me gusta hacerte compañía."],
  15:["Nuestra canción","Amor, a veces escucho una canción y se me escapa una sonrisa. Ya sabés quién se me vino a la cabeza."],
  16:["Llegó mi alegría","Gatito, cada vez que veo tu nombre en la pantalla pienso lo mismo. Ya llegó mi alegría."],
  18:["Buenos días, Chocolatito","Ojalá hoy te despiertes despacito, con cinco minutos más de cama y una sonrisa al ver este regalo."],
  19:["Mi deseo","Mi cielo, cuando pienso en el año que viene me ilusionan todas las historias que todavía nos quedan por contar."],
  20:["Para ti, Chocolatito","Sé cuánto te gusta el chocolate. Por eso escondí una cajita de bombones debajo de tu fondo de pantalla."],
  21:["Nuestro pedacito de cielo","Mi cielo, te guardé un rinconcito entre las luces y las estrellas. Hasta las Gemas de Cristal tendrían que admitir que nos quedó bonita esta constelación."],
  22:["Un cuento antes de dormir","Chocolatito, podría escuchar tu voz durante horas. Hasta la historia más sencilla me gusta más si la contás vos."],
  24:["Feliz Navidad, Amor","Si pudiera envolver un pedacito de nuestro futuro, elegiría una mañana cualquiera. Tu voz medio dormida, un «buen día» y todo el tiempo del mundo para contarnos nuestros sueños. Me hace ilusión pensar en todas las mañanas que nos quedan. Te amo. ♥"]
};

// Sorpresas opcionales. El premio ya está desbloqueado.
function sorpresa(dia,caja){
  function crear(tipo,texto=""){
    const el=document.createElement(tipo);
    el.textContent=texto;
    caja.append(el);
    return el;
  }
  const salida=crear("output");
  const decir=t=>salida.textContent=t;
  function accion(nombre,fn){
    const b=crear("button",nombre);
    b.onclick=()=>fn(b);
    return b;
  }
  function opciones(datos){
    for(const [nombre,texto] of Object.entries(datos))accion(nombre,()=>decir(texto));
  }
  function mazo(nombre,frases){
    let n=0;
    accion(nombre,()=>decir(frases[n++%frases.length]));
  }
  function encender(icono,n,final){
    let quedan=n;
    for(let k=1;k<=n;k++){
      accion(icono,b=>{
        b.disabled=true;
        decir(--quedan?"Faltan "+quedan:final);
      }).setAttribute("aria-label","Encender "+k);
    }
  }
  function fusion(){
    decir("Tocá dos gemas para fusionarlas.");
    let previa;
    const gema=crear("div");
    gema.className="gema";
    gema.setAttribute("aria-hidden","true");
    const colores=["#e53c65","#4365cc","#f6bb35"];
    ["Rubí","Zafiro","Topacio"].forEach((nombre,k)=>{
      const boton=accion("◆ "+nombre,b=>{
        if(previa===undefined){
          caja.querySelectorAll("button").forEach(t=>t.disabled=false);
          previa=k;
          b.disabled=true;
          gema.style.background=colores[k];
          decir("Ahora elegí otra gema.");
          return;
        }
        const resultado=[null,["Granate","#a42c61","Dos colores y un solo corazón."],["Ámbar","#ec7732","Un rayito de sol para vos."],["Jade","#208671","Un deseo para los dos."]][previa+k];
        gema.style.background=resultado[1];
        decir(resultado[0]+" ♥ "+resultado[2]);
        caja.querySelectorAll("button").forEach(t=>t.disabled=false);
        previa=undefined;
      });
      boton.style.borderBottom="5px solid "+colores[k];
    });
  }
  switch(dia){
    case 1:{
      decir("Hay un beso escondido en un sobre.");
      const premio=Math.floor(Math.random()*3);
      for(let k=0;k<3;k++)accion("✉ "+(k+1),b=>{
        b.disabled=true;
        b.textContent=k===premio?"♥":"✦";
        if(k===premio){
          decir("¡Muá! El primero de muchos.");
          caja.querySelectorAll("button").forEach(x=>x.disabled=true);
        }else decir("Está cerquita…");
      });
      break;
    }
    case 2:{
      decir("Prepará tu chocolate caliente.");
      const taza=crear("div","☕");
      taza.className="taza";
      let mezcla=[];
      for(const sabor of ["Cacao","Canela","Nubes"])accion("+ "+sabor,b=>{
        b.disabled=true;mezcla.push(sabor);
        taza.textContent=["","☕ 🍫","☕ ✦","☕ ♥"][mezcla.length];
        decir(mezcla.length===3?"¡Listo, Chocolatito! El último ingrediente es un beso.":mezcla.join(" + "));
      });
      break;
    }
    case 3:mazo("Otro pensamiento",["A veces leo tus mensajes con tu voz.","Me encanta cuando escribimos lo mismo al mismo tiempo.","Hasta cuando veo algo absurdo pienso en contártelo."]);break;
    case 4:decir("Apagá las lucecitas para dormir.");encender("☾",4,"Que descanses, Gatito. ♥");break;
    case 5:opciones({"Tu turno":"Dedicame una canción que te haga sonreír.","Mi turno":"Te debo una canción para escuchar antes de dormir."});break;
    case 7:decir("Encendé las luces de la casita.");encender("✦",5,"Ya se ve desde la luna. ♥");break;
    case 8:mazo("Contame un chiste",["Una taza saluda a otra diciendo «¡Qué taza-ciendo!»","Un químico se despide diciendo «Ácido un placer».","Una abeja entró al gimnasio a hacer zum-ba."]);break;
    case 9:fusion();break;
    case 10:accion("Respirar ♥",b=>{
      b.disabled=true;decir("Inhalá despacito ♥");
      setTimeout(()=>decir("Soltá el aire…"),4000);
      setTimeout(()=>{decir("Acá estoy, Amor.");b.disabled=false},9000);
    });break;
    case 12:decir("Doce besitos para vos.");encender("♥",12,"Doce de doce. ¡Y uno de propina! ♥");break;
    case 13:accion("Partir la galleta",b=>{b.textContent="½  ½";decir("Predicción de hoy: un montón de chispas de chocolate y un mensaje mío que te va a hacer sonreír.");});break;
    case 14:opciones({"♡ Triste":"No hace falta tener un buen día para merecer todo mi cariño.","♥ Feliz":"Contame qué pasó. Quiero alegrarme dos veces con vos.","♡ Cansado":"Hoy ya hiciste suficiente. Descansá, Mi cielo."});break;
    case 15:{
      decir("Tu pequeño piano de cristal");
      ["Do","Re","Mi","Fa","Sol"].forEach((n,k)=>accion(n,()=>{
        decir("✦ "+n+" ✦");
        if(!window.AudioContext)return;
        const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();
        o.frequency.value=[523.25,587.33,659.26,698.46,783.99][k];
        g.gain.value=.08;g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.8);
        o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.82);o.onended=()=>a.close();
      }));
      break;
    }
    case 16:{
      const frase=["Ya","llegó","mi","alegría"];let n=0;
      decir("Ordená las palabras.");
      for(const palabra of ["alegría","mi","Ya","llegó"])accion(palabra,b=>{
        if(frase[n]===palabra){b.disabled=true;n++}
        decir(frase.slice(0,n).join(" ")+(n===4?" ♥":" …"));
      });break;
    }
    case 17:mazo("Descubrir una medalla",["🏅 Por hacerme reír cuando no tengo ganas.","🏅 Por convertir cinco minutos de charla en dos horas.","🏅 Por tener la voz que más me gusta."]);break;
    case 18:accion("Que salga el sol",b=>{caja.classList.add("amanecer");b.textContent="☀";decir("Un chocolate caliente y un beso para empezar el día.")});break;
    case 19:{
      const deseo=crear("textarea");deseo.placeholder="Mi deseo…";deseo.maxLength=600;
      const id=clave+"-deseo";
      try{deseo.value=localStorage.getItem(id)||""}catch{}
      accion("Guardar deseo",()=>{try{localStorage.setItem(id,deseo.value);decir("Guardado en este navegador ♥")}catch{decir("No se pudo guardar. Copiá tu deseo antes de salir.")}});break;
    }
    case 20:{
      decir("Abrí los tres bombones.");
      ["Un beso de chocolate.","Un abrazo de caramelo.","Te amo, Chocolatito. ♥"].forEach((texto,k)=>{
        accion("🍫",b=>{b.disabled=true;b.textContent="♥";decir(texto)}).setAttribute("aria-label","Bombón "+(k+1));
      });break;
    }
    case 21:decir("Encendé nuestra constelación.");encender("★",10,"Mi constelación favorita. ♥");break;
    case 22:opciones({"Un cuento":"Vale por un cuento inventado con vos de protagonista.","Una canción":"Vale por un estribillo cantado por mí, sin repetir tomas.","Un secreto":"Vale por una confesión que nunca te hice."});break;
    case 23:accion("Abrir mi colección",b=>{b.remove();decir("♥ ".repeat(abiertos.size).trim());crear("small",abiertos.size+" sorpresas abiertas. Un corazón por cada una.")});break;
    case 24:accion("Abrir la última estrella",b=>{b.remove();decir("Amor, en todo el universo, mi parte favorita sigue siendo coincidir con vos. ♥");crear("div","✦").className="gema"});break;
    default:caja.hidden=true;
  }
}


