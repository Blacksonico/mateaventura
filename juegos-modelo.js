/* Las filas de cada juego son niveles. Cada nivel contiene tres rondas. */
(function (root) {
  'use strict';
  const skills = {suma:'Sumas', resta:'Restas', multi:'Multiplicaciones', division:'Divisiones'};
  const levels = ['Explorador', 'Aventurero', 'Maestro'];
  const games = [
    {id:'canastas', name:'Canastas de cosecha', skill:'suma', tag:'Sumas', art:'fruta', theme:'oro', sign:'+', desc:'Junta las fresas de mi huerta en una canasta.', goal:'Reunir dos colecciones y escribir el total.', scale:['2 + 3, 4 + 2 y 3 + 4. Traslada y cuenta de uno en uno.','5 + 4, 6 + 3 y 5 + 6. Puedes mover una canasta entera.','9 + 7, 8 + 9 y 9 + 9. Predice el total y compruébalo reuniendo las fresas.']},
    {id:'biblioteca', name:'Biblioteca del Gato', skill:'resta', tag:'Restas', art:'libro', theme:'agua', sign:'−', desc:'Ayúdame a prestar libros para la hora del cuento.', goal:'Representar una sustracción y comparar dos colecciones.', scale:['Presta 2 de 7, 3 de 8 y 4 de 6. Cuenta lo que queda.','Presta 4 de 12, 6 de 11 y 5 de 14. Escribe cuántos quedan.','Presta 7 de 16, 9 de 18 y 8 de 20. Calcula la diferencia entre prestados y disponibles.']},
    {id:'tren', name:'Tren de los grupos', skill:'multi', tag:'Multiplicaciones', art:'tren', theme:'coral', sign:'×', desc:'Llena mis vagones con grupos iguales de cajas.', goal:'Relacionar grupos iguales, suma repetida y multiplicación.', scale:['2 × 2, 3 × 2 y 2 × 4. Forma cargas iguales.','3 × 3, 4 × 3 y 3 × 4. Forma las cargas y escribe el total.','4 × 4, 5 × 4 y 4 × 5. Deduce la carga de cada vagón a partir del total.']},
    {id:'mesa', name:'La mesa compartida', skill:'division', tag:'Divisiones', art:'plato', theme:'verde', sign:'÷', desc:'Sirve mi merienda para que todos reciban lo mismo.', goal:'Repartir todo en partes iguales e interpretar el cociente.', scale:['4 ÷ 2, 6 ÷ 3 y 6 ÷ 2. Sirve una fresa por turno.','9 ÷ 3, 12 ÷ 4 y 12 ÷ 3. Reparte y escribe la porción individual.','16 ÷ 4, 20 ÷ 5 y 20 ÷ 4. Anticipa la porción y compruébala repartiendo.']},
    {id:'memoria', name:'Parejas de la merienda', skill:'mixta', tag:'Retos matemáticos', art:'cartas', theme:'violeta', sign:'=', desc:'Encuentra la bandeja que corresponde a cada pedido.', goal:'Reconocer la operación implícita en un pedido y vincularlo con una cantidad.', scale:['2 pedidos de juntar o quitar. Resultados de 3 a 8 panes.','3 pedidos de juntar, quitar o agrupar. Resultados de 6 a 16 panes.','4 pedidos con las cuatro operaciones. Resultados de 7 a 32 panes.']},
    {id:'saltos', name:'La ruta de los saltos', skill:'recta', tag:'Retos matemáticos', art:'recta', theme:'agua', sign:'↗', desc:'Lleva mis cartas de una casa a otra por la calle numerada.', goal:'Planear desplazamientos y relacionar su dirección con suma y resta.', scale:['Una entrega por ronda. Entre las casas 1 y 6 con saltos de ±1.','Una entrega por ronda. Entre las casas 2 y 10 con saltos de ±1 o ±2.','Dos entregas seguidas por ronda. Entre las casas 1 y 14 con saltos de ±2 o ±3.']},
    {id:'mercado', name:'Mercado de monedas', skill:'mixta', tag:'Retos matemáticos', art:'moneda', theme:'oro', sign:'+', desc:'Elige las monedas para pagar mis compras en la feria.', goal:'Calcular el costo de una compra y componer el pago exacto.', scale:['Un artículo cuesta 4, 5 o 6. Usa monedas de 1 y 2.','Suma dos precios distintos. Totales de 8, 11 o 13. Monedas de 1, 2 y 5.','Multiplica unidades por precio y suma otro artículo. Totales de 14, 17 o 23. Monedas de 2, 5 y 10.']}
  ];
  const quiz = [
    {k:'suma',prompt:'Tengo 2 fresas y recojo 3 más. ¿Cuántas junto?',options:[4,5,6],correct:5,groups:[2,3],art:'fruta',link:'+',hint:'Cuenta las dos canastas como una sola.'},
    {k:'resta',prompt:'Hay 8 libros. Presto 3. ¿Cuántos me quedan?',options:[5,6,3],correct:5,groups:[8],cross:3,art:'libro',hint:'Los libros tachados ya salieron. Cuenta los que siguen en el estante.'},
    {k:'multi',prompt:'Pongo 2 panes en cada uno de 3 platos. ¿Cuántos panes serví?',options:[5,8,6],correct:6,groups:[2,2,2],art:'pan',hint:'Cuenta de dos en dos, una vez por plato.'},
    {k:'division',prompt:'Reparto 8 fresas en 2 platos iguales. ¿Cuántas van en cada plato?',options:[2,4,6],correct:4,groups:[8],art:'fruta',hint:'Imagina que das una fresa a cada plato en cada vuelta.'},
    {k:'suma',prompt:'Tengo 14 fichas. Gano 8 más. ¿Cuántas fichas tengo ahora?',options:[20,24,22],correct:22,labels:['14 fichas','+','8 fichas'],art:'ficha',hint:'A 14 le faltan 6 para llegar a 20. De las 8 que ganaste, ¿cuántas quedan por sumar?'},
    {k:'resta',prompt:'Guardo 24 fichas y uso 9 para jugar. ¿Cuántas me quedan?',options:[15,17,13],correct:15,labels:['24 fichas','−','9 fichas'],art:'ficha',hint:'Prueba quitar 10 y devolver una. Así habrás quitado 9.'},
    {k:'multi',prompt:'Armo 6 bolsas con 4 fichas en cada una. ¿Cuántas fichas guardé?',options:[20,24,28],correct:24,labels:['6 bolsas','×','4 fichas'],art:'ficha',hint:'Cuenta las bolsas de cuatro en cuatro.'},
    {k:'division',prompt:'Reparto 30 fichas entre 5 amigos por igual. ¿Cuántas recibe cada uno?',options:[6,5,7],correct:6,labels:['30 fichas','÷','5 amigos'],art:'ficha',hint:'Busca un número que, repetido cinco veces, complete 30.'}
  ];
  const rounds = {
    canastas:[[[2,3],[4,2],[3,4]],[[5,4],[6,3],[5,6]],[[9,7],[8,9],[9,9]]],
    biblioteca:[[[7,2],[8,3],[6,4]],[[12,4],[11,6],[14,5]],[[16,7],[18,9],[20,8]]],
    tren:[[[2,2],[3,2],[2,4]],[[3,3],[4,3],[3,4]],[[4,4],[5,4],[4,5]]],
    mesa:[[[2,2],[3,2],[2,3]],[[3,3],[4,3],[3,4]],[[4,4],[5,4],[4,5]]],
    saltos:[[[1,[4],[1]],[6,[3],[1]],[2,[6],[1]]],[[2,[8],[1,2]],[10,[5],[1,2]],[3,[10],[1,2]]],[[1,[5,10],[2,3]],[14,[8,3],[2,3]],[4,[10,5],[2,3]]]],
    mercado:[[[[['Manzana',1,4]],[1,2]],[[['Jugo',1,5]],[1,2]],[[['Pera',1,6]],[1,2]]],
             [[[['Jugo',1,5],['Pera',1,3]],[1,2,5]],[[['Pan',1,4],['Manzana',1,7]],[1,2,5]],[[['Mango',1,8],['Pera',1,5]],[1,2,5]]],
             [[[['Manzana',4,2],['Pan',1,6]],[2,5,10]],[[['Jugo',2,6],['Pan',1,5]],[2,5,10]],[[['Pan',3,6],['Jugo',1,5]],[2,5,10]]]]
  };
  const orders = [
    [[[2,3],[6,3]],[[4,3],[8,4]],[[5,3],[7,2]]],
    [[[7,8],[14,6],[3,4]],[[8,6],[15,9],[3,5]],[[9,7],[18,7],[4,3]]],
    [[[15,12],[26,9],[6,5],[42,6]],[[16,12],[32,8],[4,8],[56,7]],[[17,8],[31,9],[6,4],[54,6]]]
  ];
  function pairs(level,round){
    return orders[level][round].map(([a,b],i)=>{
      const text=[`Tengo ${a} panes y horneo ${b} más.`,`De ${a} panes, vendo ${b}.`,`Lleno ${a} bolsas con ${b} panes en cada una.`,`Reparto ${a} panes entre ${b} mesas. ¿Cuántos en cada mesa?`][i];
      return {text, result:[a+b,a-b,a*b,a/b][i], expression:`${a} ${['+','−','×','÷'][i]} ${b}`};
    });
  }
  function score(answers){
    const profile={suma:0,resta:0,multi:0,division:0};
    quiz.forEach((q,i)=>{if(answers[i]===q.correct)profile[q.k]++;});
    return profile;
  }
  function baseline(profile){
    const total=Object.values(profile||{}).reduce((sum,n)=>sum+n,0);
    return total>=7?2:total>=4?1:0;
  }
  function normalize(input){
    const result={profile:null,wins:{},boosts:{},sound:true};
    if(!input || typeof input!=='object')return result;
    if(Object.keys(skills).every(k=>[0,1,2].includes(input.profile?.[k])))result.profile=Object.fromEntries(Object.keys(skills).map(k=>[k,input.profile[k]]));
    for(const {id} of games){
      for(const field of ['wins','boosts']){
        const n=input[field]?.[id];
        if(Number.isInteger(n)&&n>0) result[field][id]=Math.min(field==='wins'?3:2,n);
      }
    }
    if(typeof input.sound==='boolean') result.sound=input.sound;
    return result;
  }
  const levelFor=(data,game)=>Math.min(2,baseline(data.profile)+(data.boosts[game.id]||0));
  const fixtures=(id,level,round)=>rounds[id]?.[level]?.[round];
  root.MateJuegos={skills,levels,games,quiz,pairs,fixtures,score,baseline,levelFor,normalize};
})(globalThis);
