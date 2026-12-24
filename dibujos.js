// Miniaturas vectoriales. Todas comparten la misma paleta.
const crema='#fff1d5', rojo='#c62f39', rosa='#faadab', verde='#145747', oro='#f8bf50', pan='#c87b3f';
const trazo=(d,c,w=0)=>'<path d="'+d+'" fill="'+(w?'none':c)+'" stroke="'+c+'" stroke-width="'+w+'"/>';
const punto=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const grupo=(s,x,y,k=1,a=0)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+k+')">'+s+'</g>';
const gira=(s,n)=>Array.from({length:n},(_,i)=>grupo(s,0,0,1,i*360/n)).join('');
const corazon=trazo('M0 25C-55 -9 -18 -39 0 -15C18 -39 55 -9 0 25',rojo);
const estrella=trazo('M0 -32L9 -10L33 -9L15 6L21 30L0 17L-21 30L-15 6L-33 -9L-9 -10Z',oro);
const lazo=trazo('M0 0Q-40 -33 -31 -5Q-29 6 0 0Q34 6 31 -10Q30 -29 0 0M0 0Q-6 22 -21 28M0 0Q7 22 21 28',rojo,7)+punto(0,0,7,rojo);
const pino=trazo('M0 18V36',pan,8)+trazo('M0 -31L-19 -5H-11L-25 10H-15L-32 26Q0 32 32 26L15 10H25L11 -5H19Z',verde)+grupo(estrella,0,-29,.36)+punto(-8,1,4,rosa)+punto(10,14,4,oro)+punto(-13,20,3,crema);
const copo=gira(trazo('M0 0V-35M-9 -28L0 -19L9 -28',crema,4)+punto(0,-36,3,oro),6);
const taza=trazo('M19 -10H29C48 -10 38 18 20 15',crema,7)+trazo('M-29 -16H24V9Q24 30 1 30H-7Q-29 30 -29 9Z',crema)+trazo('M-24 -11H19',pan,5)+grupo(corazon,-2,9,.48)+trazo('M-10 -24Q-4 -28 -10 -36M4 -24Q10 -28 4 -36',crema,3);
const sobre=trazo('M-36 -24H36V24H-36Z',crema)+trazo('M-35 -22L0 5L35 -22M-35 23L-9 -2M35 23L9 -2',rosa,3)+grupo(corazon,0,2,.52);
const regalo=trazo('M-29 -10H29V30H-29Z',oro)+trazo('M-33 -18H33V-5H-33Z',crema)+trazo('M0 -18V30',rojo,10)+grupo(lazo,0,-18,.94);
const bola=trazo('M0 -38V-18',oro,11)+punto(0,5,29,rojo)+grupo(copo,0,5,.61);
const dulce=trazo('M-12 33V-16A14 14 0 0 1 16 -16',crema,14)+trazo('M-18 26L-6 20M-18 9L-6 3M-18 -8L-6 -14M-11 -31L-4 -22M6 -36L4 -25M20 -24L10 -21',rojo,6);
const galleta=punto(0,0,33,pan)+gira(punto(0,-27,2,crema),16)+grupo(corazon,0,0,.68);
const vela=trazo('M-15 -8H15V31H-15Z',crema)+trazo('M0 -13Q-16 -17 2 -40Q17 -16 0 -13',oro)+grupo(corazon,0,11,.38);
const acebo=trazo('M0 0Q-31 5 -39 -24Q-8 -27 0 0Q28 4 37 -29Q8 -26 0 0',verde)+punto(-8,0,9,rojo)+punto(9,-2,9,rojo)+punto(2,12,9,rojo);
const casa=trazo('M-27 -6L0 -31L27 -6V30H-27Z',pan)+trazo('M-34 -5L0 -35L34 -5M-31 31H31',crema,7)+trazo('M-8 30V11H8V30',rojo)+grupo(corazon,0,-6,.39);
const calcetin=trazo('M-17 -25H15V4C52 0 39 33 19 33H-5Q-17 33 -17 21Z',rojo)+trazo('M-22 -32H20V-16H-22Z',crema)+grupo(estrella,0,4,.38);
const nieve=punto(0,13,23,crema)+punto(0,-15,17,crema)+punto(-6,-17,2,verde)+punto(6,-17,2,verde)+trazo('M0 -13L12 -9L0 -8',pan)+trazo('M-18 -1H17L21 15',rojo,7)+punto(0,10,3,verde)+punto(0,22,3,verde);
const dibujos=[sobre,taza,pino,calcetin,bola,galleta,casa,copo,estrella,lazo,vela,corazon,dulce,nieve,acebo,regalo,bola,taza,estrella,calcetin,pino,galleta,sobre,regalo];
// Microsoft Fluent Emoji 3D · licencia MIT en arte/LICENSE.txt
const figuras = [
  "love_letter","hot_beverage","christmas_tree","socks","bell","cookie",
  "house","snowflake","teddy_bear","ribbon","candle","sparkling_heart",
  "lollipop","snowman","musical_notes","wrapped_gift","deer","chocolate_bar",
  "glowing_star","scarf","evergreen_tree","cupcake","penguin","heart_with_ribbon"
];
function escena(i){
  const estrellaMini='<path fill="#ffe5a3" d="M0 -6 Q1 -1 5 0 Q1 1 0 6 Q-1 1 -5 0 Q-1 -1 0 -6"/>';
  const detalle=grupo(estrellaMini,-44,6,1)+grupo(estrellaMini,43,-21,.8)+grupo(estrellaMini,37,27,.53);
  const figura='<image href="arte/'+figuras[i]+'.png" x="-41" y="-41" width="82" height="82"/>';
  return '<svg class="miniatura" aria-hidden="true" viewBox="-60 -46 120 92">'+detalle+grupo(figura,0,1,1,[-7,0,0,7,-8,5][i%6])+'</svg>';
}
const portadas = new Map();
function ilustracion(i){
  if(!portadas.has(i)) return escena(i);
  return '<svg class="portada" aria-hidden="true" viewBox="-60 -46 120 92"><image href="'+portadas.get(i)+'" x="-46" y="-46" width="92" height="92"/></svg>';
}
function dibujoOriginal(i){
  const brillo=trazo('M0 -7Q1 -1 5 0Q1 1 0 7Q-1 1 -5 0Q-1 -1 0 -7', 'currentColor');
  return '<svg aria-hidden="true" viewBox="-60 -46 120 92" stroke-linejoin="round" stroke-linecap="round">'+grupo(brillo,-46,13)+grupo(brillo,43,-23,.8)+grupo(dibujos[i],0,0,1,[ -9,0,0,12,0,8 ][i%6])+'</svg>';
}
