"use strict";

const RES = ["fortuna","fama","lealtad","prestigio"];
const MIN = 0, MAX = 8;
const SWIPE = 70;
const RES_IMG = { fortuna:"assets/fortuna-icono.jpeg", fama:"assets/fama-icono.jpeg", lealtad:"assets/lealtad-icono.jpeg", prestigio:"assets/prestigio-icono.jpeg" };
const CHAR_IMG = {
  halston:"assets/halston-portrait.jpeg", elsa:"assets/elsa-peretti.jpeg", liza:"assets/liza-minnelli.jpeg",
  joe:"assets/joe-eula.jpeg", martha:"assets/martha-graham.jpeg", norton:"assets/norton-simon-ejecutivo.jpeg",
  bianca:"assets/bianca-jagger.jpeg", andy:"assets/andy-warhol.jpeg", calvin:"assets/calvin-klein.jpeg",
  prensa:"assets/reportero-de-prensa.jpeg", costurera:"assets/costurera-del-taller.jpeg", vogue:"assets/diana-vreeland.jpeg",
  young:"assets/young-roe-halston.jpeg", madre:"assets/madre-de-roe.jpeg", padre:"assets/padre-de-roe.jpeg"
};
const CHAR_NAME = {
  halston:"Roy Halston Frowick", elsa:"Elsa Peretti", liza:"Liza Minnelli",
  joe:"Joe Eula", martha:"Martha Graham", norton:"Norton Simon",
  bianca:"Bianca Jagger", andy:"Andy Warhol", calvin:"Calvin Klein",
  prensa:"Reportero", costurera:"Costurera", vogue:"Diana Vreeland",
  young:"Roy (joven)", madre:"Sra. Frowick", padre:"Sr. Frowick"
};
const CHAR_ROLE = {
  halston:"Tú", elsa:"Amiga y diseñadora", liza:"Amiga y cantante",
  joe:"Diseñador", martha:"Coreógrafa", norton:"Ejecutivo",
  bianca:"Amiga y socialité", andy:"Amigo y artista", calvin:"Competidor",
  prensa:"Periodista", costurera:"Empleada", vogue:"Editora de Vogue",
  young:"Tú (joven)", madre:"Mamá", padre:"Papá"
};

// ══════ CARTAS ══════
const CARDS = [
  // DÍA (12)
  { id:"elsa", char:"elsa",
    dialogue:"\"Halston, Tiffany me ofrece el doble. Pero mi lugar está aquí, contigo.\"",
    situation:"Elsa Peretti —tu musa y mejor diseñadora de joyas— pide renegociar su contrato antes de irse.",
    left:{ text:"Aceptar sus condiciones", effects:[{r:"lealtad",d:1,txt:"Elsa te es leal"},{r:"fortuna",d:-1,txt:"Tus ganancias se reducen"}] },
    right:{ text:"Negarle el aumento", effects:[{r:"fortuna",d:1,txt:"Proteges tu bolsillo"},{r:"lealtad",d:-1,txt:"Elsa se distancia"},{r:"prestigio",d:-1,txt:"Tu nombre pierde brillo"}] }
  },
  { id:"sueldo", char:"costurera",
    dialogue:"\"Señor Halston, trabajamos doce horas diarias y el sueldo no alcanza.\"",
    situation:"Tus diseñadores y costureros piden un aumento colectivo. Sin ellos, no hay colección.",
    left:{ text:"Conceder el aumento", effects:[{r:"lealtad",d:1,txt:"Tu equipo te aclama"},{r:"fortuna",d:-1,txt:"El presupuesto se tensa"}] },
    right:{ text:"Negar el aumento", effects:[{r:"fortuna",d:1,txt:"Ahorras en nómina"},{r:"lealtad",d:-1,txt:"El descontento crece"}] }
  },
  { id:"jcpenney", char:"norton",
    dialogue:"\"Es una fortuna, Halston. Firma con JCPenney y serás millonario. Aunque... tu nombre será de todos.\"",
    situation:"JCPenney ofrece un contrato multimillonario por una línea 'Halston for Everyone'.",
    left:{ text:"Firmar el contrato", effects:[{r:"fortuna",d:5,txt:"El dinero entra a raudales"},{r:"prestigio",d:-3,txt:"Tu nombre deja de ser exclusivo"}] },
    right:{ text:"Rechazar la oferta", effects:[{r:"prestigio",d:1,txt:"Tu nombre mantiene su peso"},{r:"fortuna",d:-1,txt:"Dejas millones pasar"}] }
  },
  { id:"jcpenney2", char:"norton",
    dialogue:"\"Halston, el contrato ya está firmado. JCPenney quiere la línea completa en todos sus almacenes. Es más dinero, pero... tu exclusividad se diluye.\"",
    situation:"JCPenney exige expandir tu línea a sus 400 tiendas. El trato está hecho, ahora quieren más.",
    left:{ text:"Aceptar la expansión", effects:[{r:"fortuna",d:5,txt:"Las regalías se multiplican"},{r:"prestigio",d:-3,txt:"Tu nombre se vuelve común"}] },
    right:{ text:"Limitar la producción", effects:[{r:"prestigio",d:1,txt:"Defiendes tu exclusividad"},{r:"fortuna",d:-2,txt:"Pierdes ingresos masivos"}] }
  },
  { id:"martha", char:"martha",
    dialogue:"\"La danza necesita tu arte, Halston. No tengo presupuesto, pero tengo alma. ¿Me basta?\"",
    situation:"Martha Graham, la leyenda de la danza, te pide diseñar el vestuario para su nueva obra en Broadway.",
    left:{ text:"Aceptar por el arte", effects:[{r:"prestigio",d:1,txt:"La crítica te aplaude"},{r:"fortuna",d:-1,txt:"Trabajas casi gratis"}] },
    right:{ text:"Cobrar tu tarifa", effects:[{r:"fortuna",d:1,txt:"Cobras lo que vales"},{r:"prestigio",d:-1,txt:"Parece que no entiendes el arte"}] }
  },
  { id:"recorte", char:"norton",
    dialogue:"\"Los números no mienten, Halston. Recortamos materiales o cerramos el taller del piso doce.\"",
    situation:"Norton Simon Inc. exige recortar el presupuesto de producción. Tu equipo se verá afectado.",
    left:{ text:"Aceptar el recorte", effects:[{r:"fortuna",d:1,txt:"Las cuentas cuadran"},{r:"lealtad",d:-1,txt:"Tu equipo se resiente"}] },
    right:{ text:"Negarse rotundamente", effects:[{r:"lealtad",d:1,txt:"Defiendes a los tuyos"},{r:"fortuna",d:-1,txt:"Las finanzas se complican"}] }
  },
  { id:"precios", char:"halston",
    dialogue:"\"Mi ropa vale lo que cuesta. Que paguen por el nombre o que vistan de las tiendas baratas.\"",
    situation:"Tu equipo sugiere subir los precios un 25%. La marca está en su punto más alto.",
    left:{ text:"Subir los precios", effects:[{r:"fortuna",d:1,txt:"Las ventas se disparan"},{r:"lealtad",d:-1,txt:"El equipo te ve como avaro"}] },
    right:{ text:"Mantener precios", effects:[{r:"lealtad",d:1,txt:"Tu generosidad inspira"},{r:"fortuna",d:-1,txt:"Dejas dinero sobre la mesa"}] }
  },
  { id:"petroleo", char:"costurera",
    dialogue:"\"Las telas sintéticas subieron otra vez. Los proveedores quieren renegociar o cortan el suministro.\"",
    situation:"La crisis del petróleo dispara el costo de los materiales. Tu producción se encarece.",
    left:{ text:"Absorber el sobrecosto", effects:[{r:"lealtad",d:1,txt:"Tu equipo valora el esfuerzo"},{r:"fortuna",d:-1,txt:"Los márgenes se encogen"}] },
    right:{ text:"Trasladarlo al cliente", effects:[{r:"fortuna",d:1,txt:"Mantienes tu margen"},{r:"lealtad",d:-1,txt:"Los clientes protestan"}] }
  },
  { id:"rocky", char:"vogue",
    dialogue:"\"Querido, la Sra. Rockefeller quiere un vestido para la gala del Met. Pagará lo que sea, pero lo necesita para mañana.\"",
    situation:"Una de las mujeres más ricas de Nueva York exige un vestido en 24 horas. Tu equipo tendrá que quedarse hasta tarde.",
    left:{ text:"Aceptar el encargo", effects:[{r:"fortuna",d:1,txt:"El cheque es jugoso"},{r:"lealtad",d:-1,txt:"Tu equipo está agotado"}] },
    right:{ text:"Recomendar a otro", effects:[{r:"lealtad",d:1,txt:"Tu equipo descansa"},{r:"fortuna",d:-1,txt:"Pierdes una fortuna"}] }
  },
  { id:"agotados", char:"costurera",
    dialogue:"\"Señor Halston, la gente está agotada. Tres meses sin un domingo libre. Esto no puede seguir así.\"",
    situation:"Llevan tres meses sin un solo día libre. La productividad y el ánimo están por el suelo.",
    left:{ text:"Dar tres días libres", effects:[{r:"lealtad",d:1,txt:"El equipo te adora"},{r:"fortuna",d:-1,txt:"La producción se retrasa"}] },
    right:{ text:"Seguir igual", effects:[{r:"fortuna",d:1,txt:"La producción no para"},{r:"lealtad",d:-1,txt:"El rencor se acumula"}] }
  },
  { id:"sindicato", char:"costurera",
    dialogue:"\"Los muchachos quieren formar un sindicato. Dicen que usted no los escucha, que solo vive para la fiesta.\"",
    situation:"Los trabajadores del taller votan para sindicalizarse. Es legal, pero complica tu control.",
    left:{ text:"Permitir el sindicato", effects:[{r:"lealtad",d:1,txt:"Ganas su confianza"},{r:"fortuna",d:-1,txt:"Las reglas se endurecen"}] },
    right:{ text:"Bloquear la sindicalización", effects:[{r:"fortuna",d:1,txt:"Mantienes el poder"},{r:"lealtad",d:-1,txt:"La desconfianza crece"}] }
  },
  { id:"perfume", char:"vogue",
    dialogue:"\"Un perfume, Halston. Tu nombre en un frasco. Será eterno. Pero la campaña cuesta una millonada.\"",
    situation:"Lanzar 'Halston Parfum' podría ser tu legado eterno, pero el marketing es prohibitivo.",
    left:{ text:"Lanzar el perfume", effects:[{r:"prestigio",d:1,txt:"Tu nombre trasciende"},{r:"fortuna",d:-1,txt:"Inviertes hasta el último dólar"}] },
    right:{ text:"Esperar un mejor momento", effects:[{r:"fortuna",d:1,txt:"Tu capital está seguro"},{r:"prestigio",d:-1,txt:"Otra oportunidad perdida"}] }
  },
  { id:"calidad", char:"costurera",
    dialogue:"\"Los botones de la nueva línea están fallando. Podemos mandarlos igual, quizás nadie lo note.\"",
    situation:"Un lote de producción tiene defectos. Puedes enviarlo así o retrabajarlo y retrasar la entrega.",
    left:{ text:"Enviar igual", effects:[{r:"fortuna",d:1,txt:"Cumples con la fecha"},{r:"prestigio",d:-1,txt:"La calidad se resiente"}] },
    right:{ text:"Retrabajar todo", effects:[{r:"prestigio",d:1,txt:"La excelencia habla"},{r:"fortuna",d:-1,txt:"Pierdes tiempo y dinero"}] }
  },
  // NOCHE (12)
  { id:"liza", char:"liza",
    dialogue:"\"¡Halston! Hoy toca Studio 54. Te espero en el VIP con Bianca. No me digas que tienes que trabajar.\"",
    situation:"Liza Minnelli te llama. La noche promete champán, celebrities y excesos.",
    left:{ text:"Ir al Studio 54", effects:[{r:"fama",d:1,txt:"Todos hablan de ti"},{r:"fortuna",d:-1,txt:"La cuenta del bar es tuya"}] },
    right:{ text:"Quedarte a trabajar", effects:[{r:"fortuna",d:1,txt:"Ahorras y produces"},{r:"fama",d:-1,txt:"No apareciste en la fiesta"}] }
  },
  { id:"studio54", char:"halston",
    dialogue:"\"¿Otra noche en la fábrica de sueños? El mundo está ahí fuera, Halston. Y te quiere ver.\"",
    situation:"El Studio 54 te espera. La prensa está en la puerta.",
    left:{ text:"Ir y dejarte ver", effects:[{r:"fama",d:1,txt:"Tu foto sale en todos lados"},{r:"lealtad",d:-1,txt:"Tu equipo trabaja sin ti"}] },
    right:{ text:"Quedarte en el taller", effects:[{r:"lealtad",d:1,txt:"Supervisas el trabajo"},{r:"fama",d:-1,txt:"La noche sigue sin ti"}] }
  },
  { id:"cocaina", char:"prensa",
    dialogue:"\"Tengo fotos, Halston. Buenas fotos. Una entrevista sincera y esto desaparece. ¿Qué dices?\"",
    situation:"Un reportero del New York Times ha descubierto tu consumo.",
    left:{ text:"Dar la entrevista", effects:[{r:"lealtad",d:1,txt:"Tu gente te apoya"},{r:"fama",d:-1,txt:"La verdad sale a la luz"}] },
    right:{ text:"Negarte y amenazar", effects:[{r:"fama",d:1,txt:"El escándalo te hace famoso"},{r:"lealtad",d:-1,txt:"Tus amigos se preocupan"}] }
  },
  { id:"bianca", char:"bianca",
    dialogue:"\"Halston, cariño, necesito un vestido para los Oscars. Algo que haga llorar a la prensa. Tienes tres días.\"",
    situation:"Bianca Jagger aparece en tu puerta sin avisar.",
    left:{ text:"Diseñarlo tú mismo", effects:[{r:"fama",d:1,txt:"Bianca te mencionará en cada entrevista"},{r:"fortuna",d:-1,txt:"Dejas tu trabajo de lado"}] },
    right:{ text:"Delegarlo a tu equipo", effects:[{r:"fortuna",d:1,txt:"No interrumpes tu agenda"},{r:"fama",d:-1,txt:"Bianca quería al maestro"}] }
  },
  { id:"warhol", char:"andy",
    dialogue:"\"He hecho un retrato tuyo. Serigrafía en dorado y negro. Será tu mejor portada. ¿Te animas?\"",
    situation:"Andy Warhol quiere colaborar contigo: una serie de retratos para tu nueva campaña.",
    left:{ text:"Aceptar la colaboración", effects:[{r:"fama",d:1,txt:"El arte y la moda se funden"},{r:"prestigio",d:-1,txt:"Algunos te llaman comercial"}] },
    right:{ text:"Declinar cortésmente", effects:[{r:"prestigio",d:1,txt:"Te mantienes clásico"},{r:"fama",d:-1,txt:"Te pierdes el momento"}] }
  },
  { id:"disco", char:"halston",
    dialogue:"\"Todo Nueva York baila. La moda disco explota. ¿Vas a quedarte fuera o vas a vestir a la ciudad?\"",
    situation:"La fiebre disco lo inunda todo. Tu equipo te ruega que diseñes algo 'bailable'.",
    left:{ text:"Diseñar moda disco", effects:[{r:"fortuna",d:1,txt:"Las ventas se disparan"},{r:"prestigio",d:-1,txt:"Los críticos arrugan la nariz"}] },
    right:{ text:"Mantener tu estilo clásico", effects:[{r:"prestigio",d:1,txt:"Los puristas te aplauden"},{r:"fortuna",d:-1,txt:"Las ventas se estancan"}] }
  },
  { id:"fiesta", char:"bianca",
    dialogue:"\"La fiesta en tu torre será la más legendaria del año. Todo Nueva York quiere venir. ¿Los dejas pasar?\"",
    situation:"Ofreces una fiesta en tu ático de la Olympic Tower.",
    left:{ text:"Abrir las puertas a todos", effects:[{r:"fama",d:1,txt:"Eres el anfitrión del año"},{r:"lealtad",d:-1,txt:"Descuidas tu círculo íntimo"}] },
    right:{ text:"Solo invitados selectos", effects:[{r:"lealtad",d:1,txt:"Tus amigos se sienten especiales"},{r:"fama",d:-1,txt:"Los excluidos hablan mal"}] }
  },
  { id:"time", char:"prensa",
    dialogue:"\"Portada de Time, Halston. 'El hombre que vistió América'. Una semana de entrevistas. ¿Aceptas?\"",
    situation:"La revista Time quiere hacerte un perfil de portada.",
    left:{ text:"Dar el reportaje", effects:[{r:"fama",d:1,txt:"Tu cara está en todos los quioscos"},{r:"lealtad",d:-1,txt:"Tu equipo te ve poco"}] },
    right:{ text:"Rechazar, estás ocupado", effects:[{r:"lealtad",d:1,txt:"Estás presente en el taller"},{r:"fama",d:-1,txt:"Otra portada perdida"}] }
  },
  { id:"calvin", char:"calvin",
    dialogue:"\"Bonita colección, Halston. Lástima que mi ropa interior esté vendiendo más que tus vestidos de gala.\"",
    situation:"Calvin Klein te reta públicamente en una entrevista.",
    left:{ text:"Responder con altura", effects:[{r:"prestigio",d:1,txt:"Quedas como un caballero"},{r:"fortuna",d:-1,txt:"No capitalizas la polémica"}] },
    right:{ text:"Contraatacar duramente", effects:[{r:"fortuna",d:1,txt:"La polémica vende"},{r:"prestigio",d:-1,txt:"Te ves amargado"}] }
  },
  { id:"acoso", char:"prensa",
    dialogue:"\"¡Halston! ¿Es cierto lo de la cocaína? ¿Su relación con Liza? ¿La pelea con Norton Simon? ¡Una foto, Halston!\"",
    situation:"Los paparazzi te acosan a la salida de un restaurante.",
    left:{ text:"Ignorarlos y seguir", effects:[{r:"lealtad",d:1,txt:"Tu entorno valora tu discreción"},{r:"fama",d:-1,txt:"No das declaraciones jugosas"}] },
    right:{ text:"Darles lo que quieren", effects:[{r:"fama",d:1,txt:"Sales en todos los titulares"},{r:"lealtad",d:-1,txt:"Tu familia se preocupa"}] }
  },
  { id:"cena", char:"norton",
    dialogue:"\"Una copa de vino y una oferta, Halston. Véndeme tu marca. Te retirarás con cien millones.\"",
    situation:"Durante una cena de gala, un magnate te ofrece comprar Halston Inc.",
    left:{ text:"Vender la marca", effects:[{r:"fortuna",d:1,txt:"Eres inmensamente rico"},{r:"prestigio",d:-1,txt:"Tu legado deja de ser tuyo"}] },
    right:{ text:"Mantenerte independiente", effects:[{r:"prestigio",d:1,txt:"Controlas tu destino"},{r:"fortuna",d:-1,txt:"El dinero pasa de largo"}] }
  },
  { id:"vogue", char:"vogue",
    dialogue:"\"Querido, Vogue quiere un editorial completo. Pero solo si usas a nuestras modelos, no a tus musas de la calle.\"",
    situation:"Vogue ofrece un editorial de 12 páginas.",
    left:{ text:"Aceptar sus condiciones", effects:[{r:"fama",d:1,txt:"La revista es portada nacional"},{r:"fortuna",d:-1,txt:"Pagas de tu bolsillo"}] },
    right:{ text:"Insistir en tus musas", effects:[{r:"fortuna",d:-1,txt:"El editorial queda más pequeño"},{r:"prestigio",d:1,txt:"Defiendes tu visión artística"}] }
  },
  // DORADA: VERSALLES
  { id:"versalles", char:"halston",
    dialogue:"\"París nos espera. Los americanos contra los franceses. El mundo de la moda observa. Es nuestra noche.\"",
    situation:"La Batalla de Versalles. El desfile que definirá tu carrera. Todo o nada.",
    left:{ text:"Deslumbrar al mundo", effects:[
      {r:"fortuna",d:1,txt:"Los inversores te adoran"},
      {r:"fama",d:1,txt:"Tu nombre es leyenda"},
      {r:"lealtad",d:1,txt:"Tu equipo está orgulloso"},
      {r:"prestigio",d:1,txt:"Eres inmortal"}
    ]},
    right:{ text:"Jugar sobre seguro", effects:[
      {r:"fortuna",d:-1,txt:"El conservadurismo no paga"},
      {r:"fama",d:-1,txt:"Te conformas con poco"},
      {r:"lealtad",d:-1,txt:"Tu equipo está decepcionado"},
      {r:"prestigio",d:-1,txt:"Otra oportunidad perdida"}
    ]}
  },

  // ══════ NUEVAS: DÍA (8) ══════
  { id:"liz", char:"vogue",
    dialogue:"\"Elizabeth Taylor quiere un vestido para los Oscars. Pagará cincuenta mil. Pero lo necesita para ayer, querido.\"",
    situation:"Una llamada de Diana Vreeland: la actriz más famosa del mundo exige un vestido en 48 horas.",
    left:{ text:"Aceptar el reto", effects:[{r:"fortuna",d:2,txt:"El cheque de Liz engorda tu cuenta"},{r:"lealtad",d:-1,txt:"Tu equipo trabaja hasta el amanecer"}] },
    right:{ text:"Recomendar a otro diseñador", effects:[{r:"lealtad",d:1,txt:"Tu equipo descansa"},{r:"fortuna",d:-1,txt:"Pierdes una oportunidad de oro"},{r:"prestigio",d:-1,txt:"Liz nunca lo olvida"}] }
  },
  { id:"coke", char:"costurera",
    dialogue:"\"Señor Halston, encontraron esto en el baño de los diseñadores. La prensa está afuera preguntando.\"",
    situation:"Un sobre con polvo blanco apareció en el taller. Los periódicos de la tarde ya lo saben.",
    left:{ text:"Echar al responsable", effects:[{r:"lealtad",d:1,txt:"Tu equipo respira aliviado"},{r:"prestigio",d:-2,txt:"El escándalo salpica tu nombre"}] },
    right:{ text:"Taparlo y seguir", effects:[{r:"fortuna",d:1,txt:"Evitas una crisis de relaciones públicas"},{r:"lealtad",d:-1,txt:"El rumor se extiende entre tus empleados"},{r:"prestigio",d:-1,txt:"Las malas lenguas hablan"}] }
  },
  { id:"tv", char:"prensa",
    dialogue:"\"Un programa nuevo, Halston. 'Battle of the Designers'. Tú como juez. Te hará famoso en todos los hogares de América.\"",
    situation:"La televisión quiere llevarte a las masas. El dinero es bueno, pero el formato es... vulgar.",
    left:{ text:"Aceptar ser juez", effects:[{r:"fortuna",d:2,txt:"El cheque televisivo es generoso"},{r:"prestigio",d:-1,txt:"Los críticos de moda te llaman 'mainstream'"}] },
    right:{ text:"Rechazar educadamente", effects:[{r:"prestigio",d:1,txt:"Mantienes tu estatus de elite"},{r:"fortuna",d:-1,txt:"Dejas el dinero fácil pasar"}] }
  },
  { id:"huelga", char:"costurera",
    dialogue:"\"¡Huelga! ¡Huelga! Los muchachos están en la puerta con carteles. Dicen que usted es un explotador.\"",
    situation:"Trabajadores del taller bloquean la entrada. La colección de primavera está en riesgo.",
    left:{ text:"Negociar con los líderes", effects:[{r:"lealtad",d:2,txt:"El diálogo calma los ánimos"},{r:"fortuna",d:-1,txt:"Las concesiones cuestan dinero"}] },
    right:{ text:"Llamar a la policía", effects:[{r:"fortuna",d:1,txt:"La producción se reanuda"},{r:"lealtad",d:-2,txt:"El sindicato te declara la guerra"},{r:"prestigio",d:-1,txt:"La prensa te llama dictador"}] }
  },
  { id:"japon", char:"norton",
    dialogue:"\"Una firma japonesa quiere comprar el 30% de Halston Inc. Ofrecen dos millones. Pero quieren control creativo.\"",
    situation:"Un inversor de Tokio ve potencial en tu marca. El dinero es tentador, pero el precio es tu independencia.",
    left:{ text:"Vender el 30%", effects:[{r:"fortuna",d:3,txt:"Dos millones llenan tus arcas"},{r:"prestigio",d:-2,txt:"Tu visión ya no es solo tuya"}] },
    right:{ text:"Rechazar la oferta", effects:[{r:"prestigio",d:1,txt:"Mantienes el control total"},{r:"fortuna",d:-1,txt:"Dejas pasar una fortuna"}] }
  },
  { id:"filtracion", char:"prensa",
    dialogue:"\"Alguien filtró los bocetos de tu nueva colección a Women's Wear Daily. Los tienen en portada.\"",
    situation:"Tus diseños de la colección otoño están en la calle antes de tiempo. Hay un topo en el taller.",
    left:{ text:"Investigar y purgar", effects:[{r:"lealtad",d:-1,txt:"La desconfianza envenena el ambiente"},{r:"prestigio",d:-1,txt:"El diseño filtrado pierde impacto"}] },
    right:{ text:"Rediseñar todo en una semana", effects:[{r:"prestigio",d:1,txt:"La crítica aplaude tu genio"},{r:"lealtad",d:1,txt:"Tu equipo se une contra la adversidad"},{r:"fortuna",d:-2,txt:"Rediseñar cuesta una fortuna"}] }
  },
  { id:"benefico", char:"vogue",
    dialogue:"\"La gala benéfica del Met necesita un desfile. No hay presupuesto, pero estará toda la alta sociedad de Nueva York.\"",
    situation:"Diseñar para la caridad no paga, pero te pone en la misma sala que los Rockefeller y los Vanderbilt.",
    left:{ text:"Donar tu tiempo y diseños", effects:[{r:"prestigio",d:1,txt:"La elite te adora"},{r:"fortuna",d:-1,txt:"No ves un centavo"}] },
    right:{ text:"Cobrar tu tarifa reducida", effects:[{r:"fortuna",d:1,txt:"Algo es algo"},{r:"prestigio",d:-1,txt:"Los ricos te llaman 'mercenario'"}] }
  },
  { id:"seda", char:"costurera",
    dialogue:"\"Los chinos han puesto un embargo a la seda. Los proveedores no tienen stock. La colección de verano está en el aire.\"",
    situation:"La crisis del comercio internacional paraliza tu suministro de seda china. Tu colección más importante depende de esto.",
    left:{ text:"Usar seda italiana de emergencia", effects:[{r:"fortuna",d:-2,txt:"La seda italiana cuesta el triple"},{r:"prestigio",d:1,txt:"La calidad italiana impresiona"}] },
    right:{ text:"Cancelar la colección y esperar", effects:[{r:"fortuna",d:-1,txt:"Pierdes los depósitos de los clientes"},{r:"prestigio",d:-2,txt:"Llegar tarde a la temporada te hace quedar mal"}] }
  },

  // ══════ NUEVAS: NOCHE (6) ══════
  { id:"capote", char:"bianca",
    dialogue:"\"Truman Capote quiere escribir un perfil sobre ti para Esquire. Dice que eres 'el americano más fascinante desde Carolina del Norte'.\"",
    situation:"El autor de 'A sangre fría' te sigue a una fiesta. Todo lo que digas puede aparecer impreso.",
    left:{ text:"Darle la entrevista", effects:[{r:"fama",d:2,txt:"El perfil de Capote te inmortaliza"},{r:"prestigio",d:-1,txt:"Capote es impredecible y salvaje"}] },
    right:{ text:"Evitarlo y mezclarte", effects:[{r:"prestigio",d:1,txt:"No arriesgas tu imagen"},{r:"fama",d:-1,txt:"Capote escribe igual, pero sin tus comillas"}] }
  },
  { id:"beso", char:"bianca",
    dialogue:"\"¡Halston! Los flashes no paran. Bianca te está buscando. Dicen que anoche hubo un beso en la discoteca. ¿Es cierto?\"",
    situation:"Los rumores de un romance con Bianca Jagger llegan a los titulares. La prensa quiere sangre.",
    left:{ text:"Confirmar el romance", effects:[{r:"fama",d:2,txt:"Eres la pareja del momento"},{r:"prestigio",d:-1,txt:"Los conservadores te juzgan"}] },
    right:{ text:"Negarlo todo", effects:[{r:"prestigio",d:1,txt:"Mantienes cierta dignidad"},{r:"fama",d:-1,txt:"La historia pierde chispa"}] }
  },
  { id:"poker", char:"liza",
    dialogue:"\"Mesa alta en el backgammon. Apuesta mínima: cinco mil. ¿Tienes lo que hay que tener o te quedas mirando?\"",
    situation:"Las partidas de póker en Studio 54 son legendarias. Gente de todo Nueva York viene a perder (o ganar) fortunas.",
    left:{ text:"Jugar", effects:[{r:"fortuna",d:2,txt:"La suerte está de tu lado"},{r:"prestigio",d:-1,txt:"Jugar por dinero no es elegante"}] },
    right:{ text:"Ver desde la barra", effects:[{r:"prestigio",d:1,txt:"Eres un espectador, no un ludópata"},{r:"fortuna",d:-1,txt:"El dinero no juega solo"}] }
  },
  { id:"drag", char:"halston",
    dialogue:"\"Una drag queen en el escenario lleva tu vestido de la colección del 72. El público enloquece. Te dedica el número.\"",
    situation:"En un club del Village, una artista drag versiona tu diseño más icónico. La escena underground te reclama como suyo.",
    left:{ text:"Subir al escenario y saludarla", effects:[{r:"fama",d:2,txt:"El Village te aclama"},{r:"prestigio",d:-1,txt:"La alta sociedad arruga la nariz"}] },
    right:{ text:"Mandarle una nota y champán", effects:[{r:"prestigio",d:1,txt:"Eres un caballero"},{r:"fama",d:-1,txt:"No capitalizas el momento"}] }
  },
  { id:"entrevista", char:"andy",
    dialogue:"\"Portada de Interview Magazine. Tú, yo y una botella de vodka. La entrevista más sincera de tu vida.\"",
    situation:"Andy Warhol quiere hacerte su entrevista más personal para Interview. Preguntará sobre todo: dinero, sexo, drogas y moda.",
    left:{ text:"Sincerarte sin filtro", effects:[{r:"fama",d:2,txt:"La entrevista se vuelve icónica"},{r:"prestigio",d:-2,txt:"Hablaste demasiado"}] },
    right:{ text:"Dar respuestas medidas", effects:[{r:"prestigio",d:1,txt:"Mantienes el misterio"},{r:"fama",d:-1,txt:"La entrevista es olvidable"}] }
  },
  { id:"halstonettes", char:"costurera",
    dialogue:"\"Señor Halston, las modelos se van. Calvin Klein les ofrece el doble. Dicen que aquí ya no hay futuro.\"",
    situation:"Tus modelos más icónicas están siendo cazadas por la competencia. Tu equipo de pasarela se desmorona.",
    left:{ text:"Igualar la oferta y retenerlas", effects:[{r:"fortuna",d:-2,txt:"El presupuesto de modelaje se dispara"},{r:"lealtad",d:1,txt:"Tus chicas te son leales"}] },
    right:{ text:"Dejarlas ir y buscar nuevas caras", effects:[{r:"fortuna",d:1,txt:"Ahorras en sueldos"},{r:"lealtad",d:-1,txt:"Las nuevas no tienen la misma mística"},{r:"prestigio",d:-1,txt:"Tu desfile pierde brillo"}] }
  }
];

// Pool indices
const DAY_POOL = [0,1,2,3,4,5,6,7,8,9,10,11,12, 25, 26,27,28,29,30,31,32,33];
const NIGHT_POOL = [13,14,15,16,17,18,19,20,21,22,23,24, 34,35,36,37,38,39];

// ══════ INFANCIA ══════
const CHILDHOOD_CARDS = [
  { id:"hat", title:"Amanecer en Iowa — 1938", desc:"Le regalas un sombrero a tu madre. Ella sonríe y lo guarda en el armario, entre sus secretos. Tu padre nunca debe saberlo.", img:"young" },
  { id:"fight", title:"El taller prohibido", desc:"Tu padre descubre retazos de tela bajo tu cama. La discusión con tu madre es feroz. 'Esto no es cosa de hombres', sentencia. Tú guardas silencio.", img:"madre" },
  { id:"attic", title:"El desván", desc:"Entre cajas polvorientas escondes tus creaciones. Cada puntada es un acto de rebeldía silenciosa. Nadie mira hacia arriba.", img:"young" },
  { id:"found", title:"El descubrimiento", desc:"Tu padre encuentra tus sombreros en el desván. Te mira con desprecio. 'Un hijo mío perdiendo el tiempo con telas', murmura antes de irse.", img:"padre" },
  { id:"escape", title:"Chicago — 1950", desc:"A los 16 años, tomas un tren a Chicago. Una pasantía te espera. Tu madre te despide con una bolsa de tela y una promesa: 'Vas a llegar lejos, Roy'.", img:"" }
];
const CH_ENDINGS = {
  bold:"Roy Halston Frowick dejó Iowa con un sombrero en la maleta y una promesa en el corazón. Nunca volvió a ser el mismo. Cada puntada, cada desfile, cada grito de furia en la torre de Manhattan, llevaba el eco de aquel niño que se atrevió a soñar.",
  timid:"Roy Halston Frowick siempre llevó Iowa en los huesos. Aunque conquistó Nueva York, en los momentos de silencio seguía siendo el niño que dudó. El prestigio se desvaneció, pero la memoria de aquel granero nunca lo abandonó."
};
const ENDINGS = {
  fortuna_0:"Los bancos ejecutan tus deudas. Halston Corporation se declara en bancarrota. Te quedas solo mirando Manhattan desde una torre que ya no es tuya.",
  fortuna_6:"Eres el hombre más rico de la moda. Pero no hay amigo que no te pida un préstamo. El dinero te ha comprado una soledad de lujo.",
  fama_0:"Las revistas ya no te llaman. Nadie menciona tu nombre en las fiestas. Eres polvo en los titulares de ayer.",
  fama_6:"Eres la cara de todas las portadas. No puedes caminar sin que te acosen. La fama te ha devorado vivo.",
  lealtad_0:"El taller está vacío. Tus diseñadores se fueron. Tus amigos no contestan. La lealtad era un lujo que no supiste mantener.",
  lealtad_6:"Firmas lo que te ponen, dices lo que quieren oír. Ya no eres Halston, eres un títere.",
  prestigio_0:"El prestigio se ha desvanecido. Pero Halston no nació en una torre de Manhattan. Antes del brillo hubo un niño en Iowa...",
  prestigio_6:"Te has convertido en una caricatura. Vistes con exceso, hablas con arrogancia. Nadie te respeta. Todos se ríen a tus espaldas."
};

// ══════ AUDIO ══════
const CHAR_VOICE = {
  halston:{f:150,t:'sine',g:0.22,d:0.15},
  elsa:{f:280,t:'sine',g:0.18,d:0.18},
  liza:{f:350,t:'triangle',g:0.22,d:0.12},
  joe:{f:140,t:'sawtooth',g:0.16,d:0.1},
  martha:{f:200,t:'sine',g:0.18,d:0.2},
  norton:{f:85,t:'sawtooth',g:0.25,d:0.15},
  bianca:{f:320,t:'triangle',g:0.2,d:0.14},
  andy:{f:220,t:'square',g:0.15,d:0.08},
  calvin:{f:170,t:'sawtooth',g:0.17,d:0.12},
  prensa:{f:210,t:'triangle',g:0.2,d:0.1},
  costurera:{f:260,t:'sine',g:0.18,d:0.16},
  vogue:{f:240,t:'triangle',g:0.2,d:0.2},
  young:{f:250,t:'sine',g:0.17,d:0.12},
  madre:{f:260,t:'sine',g:0.17,d:0.18},
  padre:{f:95,t:'square',g:0.22,d:0.1}
};
const AudioMan = {
  ctx:null, muted:false, ambients:{},
  ensure() {
    if (!this.ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      this.ctx = new C();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },
  swipe() {
    if (this.muted) return; if (!this.ensure()) return;
    try {
      const ctx = this.ctx, now = ctx.currentTime, dur = 0.3;
      const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 1.5);
      const src = ctx.createBufferSource(); src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(400, now);
      filter.frequency.exponentialRampToValueAtTime(3500, now + dur);
      filter.Q.value = 1.8;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.45, now); gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
      src.start(now); src.stop(now + dur);
    } catch (e) {}
  },
  resourceUp() {
    if (this.muted) return; if (!this.ensure()) return;
    try {
      const ctx = this.ctx, now = ctx.currentTime;
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(500, now); osc.frequency.exponentialRampToValueAtTime(1200, now + 0.12);
      gain.gain.setValueAtTime(0.25, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(now); osc.stop(now + 0.15);
    } catch (e) {}
  },
  resourceDown() {
    if (this.muted) return; if (!this.ensure()) return;
    try {
      const ctx = this.ctx, now = ctx.currentTime;
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(700, now); osc.frequency.exponentialRampToValueAtTime(200, now + 0.15);
      gain.gain.setValueAtTime(0.25, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(now); osc.stop(now + 0.15);
    } catch (e) {}
  },
  typeClick() {
    if (this.muted) return; if (!this.ensure()) return;
    try {
      const ctx = this.ctx, now = ctx.currentTime;
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = 1500 + Math.random() * 500;
      gain.gain.setValueAtTime(0.12, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass'; filter.frequency.value = 2000; filter.Q.value = 2.5;
      osc.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.025);
    } catch (e) {}
  },
  voice(charId) {
    if (this.muted) return; if (!this.ensure()) return;
    const p = CHAR_VOICE[charId] || {f:180,t:'sine',g:0.18,d:0.12};
    try {
      const ctx = this.ctx, now = ctx.currentTime;
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = p.t; osc.frequency.value = p.f;
      if (p.t === 'sine') {
        const o2 = ctx.createOscillator(), g2 = ctx.createGain();
        o2.type = 'triangle'; o2.frequency.value = p.f * 2;
        g2.gain.setValueAtTime(p.g * 0.35, now); g2.gain.exponentialRampToValueAtTime(0.001, now + p.d);
        o2.connect(g2); g2.connect(ctx.destination); o2.start(now); o2.stop(now + p.d);
      }
      gain.gain.setValueAtTime(p.g, now); gain.gain.exponentialRampToValueAtTime(0.001, now + p.d);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now); osc.stop(now + p.d);
    } catch (e) {}
  },
  click() {
    if (this.muted) return; if (!this.ensure()) return;
    try {
      const ctx = this.ctx, now = ctx.currentTime;
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'sine'; osc.frequency.value = 800;
      gain.gain.setValueAtTime(0.15, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.06);
    } catch (e) {}
  },
  tutorialChime() {
    if (this.muted) return; if (!this.ensure()) return;
    try {
      const ctx = this.ctx, now = ctx.currentTime;
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(500, now); osc.frequency.exponentialRampToValueAtTime(900, now + 0.15);
      gain.gain.setValueAtTime(0.18, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.2);
    } catch (e) {}
  },
  playAmbient(type) {
    this.stopAmbient();
    if (this.muted) return;
    const fm = { menu:'amb-menu', day:'amb-day', night:'amb-night', childhood:'amb-childhood' };
    const f = fm[type]; if (!f) return;
    const audio = new Audio('assets/' + f + '.mp3');
    audio.loop = true; audio.volume = 0.5;
    const p = audio.play();
    if (p) p.catch(() => {
      const h = () => { audio.play().catch(()=>{}); document.removeEventListener('click',h); document.removeEventListener('touchstart',h); };
      document.addEventListener('click', h, {once:true});
      document.addEventListener('touchstart', h, {once:true});
    });
    this.ambients[type] = { audioEl: audio };
  },
  stopAmbient() {
    Object.values(this.ambients).forEach(a => {
      if (a.audioEl) try { a.audioEl.pause(); a.audioEl.src = ''; } catch (e) {}
    });
    this.ambients = {};
  },
  toggle() {
    this.muted = !this.muted;
    if (this.muted) this.stopAmbient();
  }
};

function typeText(el, text, speed, cb) {
  if (!el) { if (cb) cb(); return; }
  el.textContent = "";
  let i = 0;
  const iv = setInterval(() => {
    if (i >= text.length) { clearInterval(iv); if (cb) cb(); return; }
    el.textContent += text[i]; AudioMan.typeClick(); i++;
  }, speed || 20);
}

// ══════ ESTADO ══════
let resources, gameDay, currentHour, dayCards, dayCardIdx, currentCard;
let nightPool, nightCardIdx, substances, substancesTimer, isNight, lostDay;
let isAnim, secretUnlocked, tutorialActive, jcPenneyAccepted, buyoutTriggered;
let chIdx;
let dragStartX, dragOff, isDrag;
let gameOverCallback;

// ══════ TUTORIAL ══════
const TUTORIAL_STEPS = [
  { text:"Eres <strong>Roy Halston Frowick</strong>, el rey de la moda en el Nueva York de los 70. Gestiona tu imperio tomando decisiones." },
  { text:"Entras al <strong>taller</strong> a las <strong>3pm</strong>. Cada decisión avanza una hora. Cuando den las 9pm, termina tu jornada.", highlight:"#game-clock" },
  { text:"<strong>Fortuna</strong>, <strong>Fama</strong>, <strong>Lealtad</strong> y <strong>Prestigio</strong> son tus recursos. Si alguno llega a <strong>0</strong>, pierdes la partida.", highlight:"#resources" },
  { text:"Cada carta trae un <strong>personaje</strong>, un <strong>diálogo</strong> y una <strong>situación</strong> que debes resolver.", highlight:"#card" },
  { text:"Desliza <strong>a la izquierda</strong> para decir <strong>SÍ</strong> o <strong>a la derecha</strong> para decir <strong>NO</strong>. Ambos tienen consecuencias.", highlight:"#card-effects" },
  { text:"Al final del día puedes ir a <strong>Studio 54</strong> (fiesta, opcional) o <strong>volver a casa</strong>. ¡Suerte!" }
];
let tutorialStepIndex = 0;

function startWithTutorial() {
  startGame();
  tutorialActive = true;
  tutorialStepIndex = 0;
  showTutorialStep(0);
}

function setTutoSiNoOpacity(v) {
  document.getElementById("ce-head-l").style.opacity = v;
  document.getElementById("ce-head-r").style.opacity = v;
}

function showTutorialStep(idx) {
  AudioMan.tutorialChime();
  // Reset SÍ/NO labels before each step
  setTutoSiNoOpacity("0");
  const s = TUTORIAL_STEPS[idx];
  if (!s) { closeTutorial(); return; }

  // Show SÍ/NO labels when highlighting card-effects
  if (s.highlight === "#card-effects") {
    setTutoSiNoOpacity("1");
  }

  const overlay = document.getElementById("tutorial-overlay");
  const hole = document.getElementById("tuto-hole");
  const tip = document.getElementById("tuto-tip");
  const text = document.getElementById("tuto-text");
  const pg = document.getElementById("tuto-pg");
  const btn = document.getElementById("tuto-btn");

  text.innerHTML = s.text;
  pg.textContent = (idx + 1) + " / " + TUTORIAL_STEPS.length;
  btn.textContent = idx >= TUTORIAL_STEPS.length - 1 ? "ENTENDIDO" : "SIGUIENTE";
  btn.onclick = function() {
    if (idx >= TUTORIAL_STEPS.length - 1) { closeTutorial(); }
    else { tutorialStepIndex++; showTutorialStep(tutorialStepIndex); }
  };

  overlay.classList.add("active");

  // Highlight cutout
  if (s.highlight) {
    const target = document.querySelector(s.highlight);
    if (target) {
      const r = target.getBoundingClientRect();
      overlay.style.background = "transparent";
      hole.style.display = "block";
      hole.style.left = r.left + "px";
      hole.style.top = r.top + "px";
      hole.style.width = r.width + "px";
      hole.style.height = r.height + "px";
      hole.style.boxShadow = "0 0 0 9999px rgba(0,0,0,0.7)";
      hole.style.border = "1px solid rgba(196,164,108,0.3)";
    }
  } else {
    overlay.style.background = "rgba(0,0,0,0.65)";
    hole.style.display = "none";
    hole.style.boxShadow = "none";
  }

  // Position tooltip dynamically
  tip.style.transform = "none";
  tip.style.maxWidth = "320px";

  if (!s.highlight) {
    tip.style.left = "50%";
    tip.style.top = "50%";
    tip.style.transform = "translate(-50%, -50%)";
    tip.style.maxWidth = "380px";
  } else {
    const target = document.querySelector(s.highlight);
    if (target) {
      const r = target.getBoundingClientRect();
      const tipW = 320, tipPad = 14, spaceAbove = r.top, spaceBelow = window.innerHeight - r.bottom;
      const tipH = 130;

      // Choose side with more room
      let topPos, leftPos;
      if (spaceAbove >= tipH + tipPad) {
        topPos = r.top - tipH - tipPad;
      } else if (spaceBelow >= tipH + tipPad) {
        topPos = r.bottom + tipPad;
      } else {
        topPos = Math.max(10, (window.innerHeight - tipH) / 2);
      }

      leftPos = Math.max(10, Math.min(window.innerWidth - tipW - 10, r.left + r.width / 2 - tipW / 2));
      tip.style.top = topPos + "px";
      tip.style.left = leftPos + "px";
    }
  }
}

function closeTutorial() {
  setTutoSiNoOpacity("0");
  const overlay = document.getElementById("tutorial-overlay");
  overlay.classList.remove("active");
  overlay.style.background = "transparent";
  const hole = document.getElementById("tuto-hole");
  hole.style.boxShadow = "none";
  hole.style.display = "none";
  tutorialActive = false;
}

// ══════ SETTINGS ══════
let muted = false;

function toggleSettings() {
  document.getElementById("settings-panel").classList.toggle("active");
}

function toggleMute() {
  muted = !muted;
  document.getElementById("sett-mute-icon").textContent = muted ? "🔇" : "🔊";
  AudioMan.muted = muted;
  if (muted) AudioMan.stopAmbient();
}

function startGame() {
  AudioMan.playAmbient('day');
  resources = {}; RES.forEach(k => resources[k] = 4);
  gameDay = 1; currentCard = null; isAnim = false;
  secretUnlocked = false; tutorialActive = false; lostDay = false; jcPenneyAccepted = false; buyoutTriggered = false;
  document.getElementById("tutorial-overlay").classList.remove("active");
  chIdx = 0;
  isNight = false;

  document.getElementById("menu-screen").style.display = "none";
  const gs = document.getElementById("game-screen");
  gs.style.display = "flex";
  gs.classList.add("phase-day");
  closeOverlays();

  document.getElementById("night-hud").style.display = "none";
  document.getElementById("childhood-screen").style.display = "none";

  updateBars();
  startDay();
}

function closeOverlays() {
  ["go-overlay","win-overlay","che-overlay","dayend-overlay","buyout-overlay"].forEach(id => {
    document.getElementById(id).classList.remove("active");
  });
}

// ══════ DÍA ══════
function shuffleArray(arr) {
  for (let i = arr.length-1; i > 0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function drawDayCards() {
  const pool = shuffleArray([...DAY_POOL]);
  let cards = pool.slice(0, 6);
  // Mandatory JCPenney when Fortuna ≤ 3 and Prestigio ≤ 3
  if (resources && resources.fortuna <= 3 && resources.prestigio <= 3) {
    const jcIdx = jcPenneyAccepted ? 3 : 2;
    if (!cards.includes(2) && !cards.includes(3)) {
      cards[cards.length - 1] = jcIdx;
    }
  }
  return cards;
}

function startDay() {
  // Día 3: compra forzada de Norton Simon
  if (gameDay >= 3 && !buyoutTriggered) {
    buyoutTriggered = true;
    showBuyout();
    return;
  }

  if (lostDay) {
    lostDay = false;
    showLostDayMessage();
    return;
  }

  dayCards = drawDayCards();
  dayCardIdx = 0;
  currentHour = 15;
  isNight = false;
  document.getElementById("night-hud").style.display = "none";

  const gs = document.getElementById("game-screen");
  gs.classList.remove("phase-night");
  gs.classList.add("phase-day");

  document.getElementById("phase-icon").textContent = "☀️";
  document.getElementById("phase-label").textContent = "TALLER";

  updateClock();
  showDayCard();
}

function showDayCard() {
  if (dayCardIdx >= dayCards.length) {
    endDay();
    return;
  }

  const ci = dayCards[dayCardIdx];
  currentCard = CARDS[ci];
  const isGolden = ci === 24;

  document.getElementById("card-portrait").src = CHAR_IMG[currentCard.char];
  document.getElementById("card-char-name").textContent = CHAR_NAME[currentCard.char] || "";
  document.getElementById("card-char-role").textContent = CHAR_ROLE[currentCard.char] || "";
  document.getElementById("card-dialogue").textContent = currentCard.dialogue;
  AudioMan.voice(currentCard.char);
  document.getElementById("card-situation").textContent = "";
  document.getElementById("card-counter").textContent = "Día " + gameDay + " · " + (dayCardIdx+1) + "/6";
  document.getElementById("ce-head-l").textContent = "◄ SÍ";
  document.getElementById("ce-head-r").textContent = "NO ►";
  document.getElementById("ce-head-l").style.opacity = "0";
  document.getElementById("ce-head-r").style.opacity = "0";

  updateClock();

  const cl = document.getElementById("card");
  cl.removeAttribute("style");
  cl.className = "";
  if (isGolden) cl.classList.add("card-golden");
  else cl.classList.add("card-day");

  cl.style.opacity = "0";
  cl.style.transform = "translateY(30px) scale(0.95)";
  void cl.offsetWidth;
  cl.style.transition = "all 0.4s ease-out";
  cl.style.opacity = "1";
  cl.style.transform = "translateY(0) scale(1)";
  isAnim = false;

  setTimeout(() => typeText(document.getElementById("card-situation"), currentCard.situation, 18), 500);
}

function endDay() {
  currentCard = null;
  isAnim = false;
  const card = document.getElementById("card");
  card.removeAttribute("style");
  card.style.display = "none";

  currentHour = 21;
  updateClock();

  document.getElementById("de-clock").textContent = "🕘 21:00";
  document.getElementById("dayend-overlay").classList.add("active");
}

function goHome() {
  document.getElementById("dayend-overlay").classList.remove("active");
  const card = document.getElementById("card");
  card.style.display = "";
  gameDay++;
  startDay();
}

function goToParty() {
  document.getElementById("dayend-overlay").classList.remove("active");
  resources.fortuna = Math.max(MIN, resources.fortuna - 3);
  updateBars(["fortuna"]);
  if (resources.fortuna <= 0) {
    showEnd("fortuna", false);
    return;
  }
  const card = document.getElementById("card");
  card.style.display = "";
  startNight();
}

// ══════ NOCHE ══════
function startNight() {
  AudioMan.playAmbient('night');
  nightPool = shuffleArray([...NIGHT_POOL]);
  nightCardIdx = 0;
  currentHour = 2;
  substances = 100;
  isNight = true;

  const gs = document.getElementById("game-screen");
  gs.classList.remove("phase-day");
  gs.classList.add("phase-night");

  document.getElementById("phase-icon").textContent = "🌙";
  document.getElementById("phase-label").textContent = "STUDIO 54";
  document.getElementById("night-hud").style.display = "flex";
  updateSubstancesBar();
  updateClock();
  showNightCard();

  if (substancesTimer) clearInterval(substancesTimer);
  substancesTimer = setInterval(() => {
    if (document.getElementById("go-overlay").classList.contains("active") ||
        document.getElementById("win-overlay").classList.contains("active")) return;
    if (substances > 0) {
      substances = Math.max(0, substances - 10);
      updateSubstancesBar();
      if (substances <= 0) passOut();
    }
  }, 1000);
}

function showNightCard() {
  if (nightCardIdx >= nightPool.length) {
    nightPool = shuffleArray([...NIGHT_POOL]);
    nightCardIdx = 0;
  }

  const ci = nightPool[nightCardIdx];
  currentCard = CARDS[ci];
  nightCardIdx++;

  document.getElementById("card-portrait").src = CHAR_IMG[currentCard.char];
  document.getElementById("card-char-name").textContent = CHAR_NAME[currentCard.char] || "";
  document.getElementById("card-char-role").textContent = CHAR_ROLE[currentCard.char] || "";
  document.getElementById("card-dialogue").textContent = currentCard.dialogue;
  AudioMan.voice(currentCard.char);
  document.getElementById("card-situation").textContent = "";
  document.getElementById("card-counter").textContent = "🌙 " + String(currentHour).padStart(2,"0") + ":00";
  document.getElementById("ce-head-l").textContent = "◄ SÍ";
  document.getElementById("ce-head-r").textContent = "NO ►";
  document.getElementById("ce-head-l").style.opacity = "0";
  document.getElementById("ce-head-r").style.opacity = "0";

  updateClock();

  const cl = document.getElementById("card");
  cl.removeAttribute("style");
  cl.className = "";
  cl.classList.add("card-night");

  cl.style.opacity = "0";
  cl.style.transform = "translateY(30px) scale(0.95)";
  void cl.offsetWidth;
  cl.style.transition = "all 0.4s ease-out";
  cl.style.opacity = "1";
  cl.style.transform = "translateY(0) scale(1)";
  isAnim = false;

  setTimeout(() => typeText(document.getElementById("card-situation"), currentCard.situation, 18), 500);
}

function updateSubstancesBar() {
  const fill = document.getElementById("substances-fill");
  fill.style.width = substances + "%";
  fill.classList.toggle("low", substances < 25);
}

function inhale() {
  if (!isNight) return;
  // No inhale if game-over or win overlay is active
  if (document.getElementById("go-overlay").classList.contains("active") ||
      document.getElementById("win-overlay").classList.contains("active")) return;
  substances = Math.min(100, substances + 25);
  updateSubstancesBar();
}

function leaveNight() {
  if (isAnim || !isNight || tutorialActive) return;
  stopNight();
  if (currentHour >= 8) {
    lostDay = true;
    showLatePenalty();
  } else {
    gameDay++;
    startDay();
  }
}

function passOut() {
  stopNight();
  resources.fortuna = Math.max(0, resources.fortuna - 1);
  lostDay = true;
  updateBars(["fortuna"]);
  showPassOutMessage();
}

function stopNight() {
  isNight = false;
  currentCard = null;
  if (substancesTimer) { clearInterval(substancesTimer); substancesTimer = null; }
  document.getElementById("night-hud").style.display = "none";
  const card = document.getElementById("card");
  card.removeAttribute("style");
  card.style.display = "none";
}

// ══════ PENALIZACIONES ══════
function showLostDayMessage() {
  const box = document.getElementById("go-box");
  document.getElementById("go-icon").src = "assets/fondo-menu-principal.jpeg";
  document.getElementById("go-title").textContent = "DÍA PERDIDO";
  document.getElementById("go-text").textContent = "Te despertaste demasiado tarde. El día pasó sin que hicieras nada.";
  document.getElementById("go-btn").textContent = "CONTINUAR";
  document.getElementById("go-btn").onclick = function() {
    document.getElementById("go-overlay").classList.remove("active");
    document.getElementById("go-btn").onclick = handleGameOverBtn;
    gameDay++;
    startDay();
  };
  document.getElementById("go-overlay").classList.add("active");
}

function showLatePenalty() {
  const box = document.getElementById("go-box");
  document.getElementById("go-icon").src = "assets/fondo-menu-principal.jpeg";
  document.getElementById("go-title").textContent = "AMANECIÓ";
  document.getElementById("go-text").textContent = "Las 8:00 AM. Saliste demasiado tarde de Studio 54. El día siguiente lo pasas durmiendo.";
  document.getElementById("go-btn").textContent = "CONTINUAR";
  document.getElementById("go-btn").onclick = function() {
    document.getElementById("go-overlay").classList.remove("active");
    document.getElementById("go-btn").onclick = handleGameOverBtn;
    gameDay++;
    startDay();
  };
  document.getElementById("go-overlay").classList.add("active");
}

function showPassOutMessage() {
  const box = document.getElementById("go-box");
  document.getElementById("go-icon").src = "assets/prestigio-icono.jpeg";
  document.getElementById("go-title").textContent = "TE DESMAYASTE";
  document.getElementById("go-text").textContent = "Las sustancias te pasaron factura. Te desplomaste en el VIP de Studio 54. Tus guardaespaldas te llevaron a casa. Fortuna -1.";
  document.getElementById("go-btn").textContent = "CONTINUAR";
  document.getElementById("go-btn").onclick = function() {
    document.getElementById("go-overlay").classList.remove("active");
    document.getElementById("go-btn").onclick = handleGameOverBtn;
    gameDay++;
    startDay();
  };
  document.getElementById("go-overlay").classList.add("active");
}

// ══════ RELOJ ══════
function updateClock() {
  document.getElementById("game-clock").textContent = String(currentHour).padStart(2,"0") + ":00";
}

function advanceHour() {
  currentHour++;
  updateClock();
}

// ══════ RECURSOS ══════
function updateBars(highlights) {
  RES.forEach(k => {
    const bar = document.getElementById("bar-"+k);
    if (!bar) return;
    bar.querySelectorAll(".rg-seg").forEach(s => {
      s.classList.toggle("filled", resources[k] >= parseInt(s.dataset.lvl));
    });
    if (highlights && highlights.includes(k)) {
      const rg = document.querySelector(`.rg[data-r="${k}"]`);
      if (rg) { rg.classList.add("rg-flash"); setTimeout(() => rg.classList.remove("rg-flash"), 600); }
    }
  });
}

function applyEff(effects) {
  const changed = [];
  const fortBefore = resources.fortuna;
  (effects||[]).forEach(e => {
    let delta = e.d;
    if (e.r === "prestigio") {
      if (delta > 0) delta = Math.max(1, Math.floor(delta / 2));
      else if (delta < 0) delta = Math.floor(delta * 1.5);
    }
    if (resources[e.r] !== undefined) { resources[e.r] = Math.max(MIN, Math.min(MAX, resources[e.r] + delta)); changed.push(e.r); }
  });
  // Cada punto de Fortuna ganado cuesta 0.5 de Prestigio
  const fortGain = resources.fortuna - fortBefore;
  if (fortGain >= 2) {
    const pLoss = Math.floor(fortGain / 2);
    resources.prestigio = Math.max(MIN, resources.prestigio - pLoss);
    if (!changed.includes("prestigio")) changed.push("prestigio");
  }
  return changed;
}

function showEffects(effects) {
  const container = document.getElementById("effects-notification");
  container.innerHTML = "";
  effects.forEach((e, i) => {
    if (e.d > 0) AudioMan.resourceUp(); else AudioMan.resourceDown();
    const el = document.createElement("div");
    el.className = "ef-notif " + (e.d > 0 ? "ef-up" : "ef-down");
    const arrow = e.d > 0 ? "▲" : "▼";
    el.innerHTML = `<span class="ef-arrow">${arrow}</span>${e.txt}`;
    container.appendChild(el);
    setTimeout(() => el.classList.add("show"), 80 * (i + 1));
  });
}

// ══════ DECISIÓN ══════
function choose(dir) {
  if (isAnim || !currentCard || tutorialActive) return;
  isAnim = true;
  AudioMan.swipe();

  const eff = dir === "left" ? currentCard.left.effects : currentCard.right.effects;
  // Track JCPenney acceptance
  if (currentCard.id === "jcpenney" && dir === "left") jcPenneyAccepted = true;
  const wasNight = isNight;

  const card = document.getElementById("card");
  card.removeAttribute("style");
  if (dir === "left") card.classList.add("exit-left");
  else card.classList.add("exit-right");

  setTimeout(() => {
    const changed = applyEff(eff);
    updateBars(changed);
    currentCard = null;

    if (!checkEnd()) {
      showEffects(eff);

      if (wasNight) {
        substances = Math.max(0, substances - 20);
        updateSubstancesBar();
        if (substances <= 0) {
          setTimeout(() => {
            document.getElementById("effects-notification").innerHTML = "";
            passOut();
          }, 800);
          return;
        }
        advanceHour();
        setTimeout(() => {
          document.getElementById("effects-notification").innerHTML = "";
          showNightCard();
        }, 1400);
      } else {
        advanceHour();
        dayCardIdx++;
        setTimeout(() => {
          document.getElementById("effects-notification").innerHTML = "";
          showDayCard();
        }, 1400);
      }
    }
  }, 300);
}

// ══════ VICTORIA / DERROTA ══════
function checkEnd() {
  if (RES.every(k => resources[k] >= MAX)) {
    setTimeout(showWin, 500);
    return true;
  }
  for (const k of RES) {
    if (resources[k] <= 0) {
      const isPrestigeSecret = (k === "prestigio" && !secretUnlocked);
      setTimeout(() => showEnd(k, isPrestigeSecret), 500);
      return true;
    }
  }
  return false;
}

function showEnd(res, secretPath) {
  const key = res + "_0";
  const txt = ENDINGS[key] || "Has perdido todo.";
  document.getElementById("go-icon").src = RES_IMG[res];
  document.getElementById("go-title").textContent = res.toUpperCase() + " se ha agotado";
  document.getElementById("go-text").textContent = txt;
  const btn = document.getElementById("go-btn");
  if (secretPath) {
    btn.textContent = "REVELAR SECRETO ►";
    btn.dataset.action = "secret";
  } else {
    btn.textContent = "VOLVER A EMPEZAR";
    btn.dataset.action = "restart";
  }
  document.getElementById("go-overlay").classList.add("active");
}

function handleGameOverBtn() {
  const btn = document.getElementById("go-btn");
  if (btn.dataset.action === "secret") {
    document.getElementById("go-overlay").classList.remove("active");
    secretUnlocked = true;
    startChildhood();
  } else {
    document.getElementById("go-overlay").classList.remove("active");
    startGame();
  }
}

function showWin() {
  document.getElementById("go-overlay").classList.remove("active");
  document.getElementById("win-overlay").classList.add("active");
}

function closeWin() {
  document.getElementById("win-overlay").classList.remove("active");
  startGame();
}

// ══════ INFANCIA ══════

function startChildhood() {
  AudioMan.playAmbient('childhood');
  document.getElementById("game-screen").style.display = "none";
  document.getElementById("childhood-screen").style.display = "flex";
  chIdx = 0;
  showChCard();
}

function showChCard() {
  if (chIdx >= CHILDHOOD_CARDS.length) { endCh(); return; }
  const c = CHILDHOOD_CARDS[chIdx];
  const isLast = chIdx >= CHILDHOOD_CARDS.length - 1;
  // Last card (age 16): hide image, update phase
  if (isLast) {
    document.getElementById("ch-img").classList.add("hidden");
    document.getElementById("ch-phase").textContent = "IOWA · 1950";
  } else {
    document.getElementById("ch-img").classList.remove("hidden");
    document.getElementById("ch-img").src = c.img ? CHAR_IMG[c.img] : "";
  }
  document.getElementById("ch-title").textContent = c.title;
  document.getElementById("ch-desc").textContent = c.desc;
  document.getElementById("ch-pg").textContent = (chIdx+1) + " / " + CHILDHOOD_CARDS.length;
  isAnim = false;
}

function chSwipe() {
  if (isAnim) return;
  AudioMan.swipe();
  chIdx++;
  if (chIdx >= CHILDHOOD_CARDS.length) { endCh(); return; }
  isAnim = true;
  setTimeout(showChCard, 200);
}

function endCh() {
  document.getElementById("childhood-screen").style.display = "none";
  document.getElementById("che-text").textContent = CH_ENDINGS.bold;
  document.getElementById("che-overlay").classList.add("active");
}

function closeChildhoodEnding() {
  document.getElementById("che-overlay").classList.remove("active");
  document.getElementById("menu-screen").style.display = "flex";
  AudioMan.playAmbient('menu');
}

// ══════ COMPRA FORZADA ══════
function showBuyout() {
  const gs = document.getElementById("game-screen");
  gs.style.display = "flex";
  gs.classList.add("phase-day");
  document.getElementById("night-hud").style.display = "none";
  document.getElementById("game-clock").textContent = "DÍA 3";
  document.getElementById("phase-icon").textContent = "💼";
  document.getElementById("phase-label").textContent = "NEGOCIACIONES";

  const overlay = document.getElementById("buyout-overlay");
  overlay.classList.add("active");
  const box = overlay.querySelector(".buyout-box");
  box.style.transform = "";
  box.style.opacity = "1";
  isAnim = false;
}

// Swipe handlers for buyout
let bDragStart, bIsDrag;
const buyoutBox = document.querySelector("#buyout-overlay .buyout-box");
function bDS(e) {
  if (isAnim) return;
  const t = e.type.startsWith("touch");
  bIsDrag = true; bDragStart = t ? e.touches[0].clientX : e.clientX;
  buyoutBox.style.transition = "none";
}
function bDM(e) {
  if (!bIsDrag) return;
  if (e.type.startsWith("touch")) e.preventDefault();
  const x = e.type.startsWith("touch") ? e.touches[0].clientX : e.clientX;
  const off = x - bDragStart;
  buyoutBox.style.transform = "translateX("+off+"px) rotate("+(off*0.04)+"deg)";
}
function bDE() {
  if (!bIsDrag) return;
  bIsDrag = false;
  AudioMan.swipe();
  const m = buyoutBox.style.transform?.match(/translateX\(([-\d.]+)/);
  const off = m ? parseFloat(m[1]) : 0;
  buyoutBox.style.transition = "all 0.3s ease";
  buyoutBox.style.transform = "";
  if (off > SWIPE) { setTimeout(acceptBuyout, 50); }
}
if (buyoutBox) {
  buyoutBox.addEventListener("mousedown", bDS);
  document.addEventListener("mousemove", bDM);
  document.addEventListener("mouseup", bDE);
  buyoutBox.addEventListener("touchstart", bDS, {passive:true});
  document.addEventListener("touchmove", bDM, {passive:false});
  document.addEventListener("touchend", bDE);
}

function acceptBuyout() {
  isAnim = true;
  document.getElementById("buyout-overlay").classList.remove("active");

  // Prestigio a 0, el resto al máximo
  resources.prestigio = 0;
  updateBars(["prestigio"]);

  setTimeout(() => {
    resources.fortuna = MAX;
    updateBars(["fortuna"]);
  }, 350);
  setTimeout(() => {
    resources.fama = MAX;
    updateBars(["fama"]);
  }, 700);
  setTimeout(() => {
    resources.lealtad = MAX;
    updateBars(["lealtad"]);
  }, 1050);

  setTimeout(() => {
    secretUnlocked = true;
    startChildhood();
  }, 1500);
}

// ══════ DRAG ══════
const cardEl = document.getElementById("card");
const czL = document.getElementById("ce-left");
const czR = document.getElementById("ce-right");

function gX(e) { return e.type.startsWith("touch") ? e.touches[0].clientX : e.clientX; }

function onDS(e) {
  if (isAnim || tutorialActive) return;
  isDrag = true; dragStartX = gX(e); dragOff = 0;
  cardEl.style.transition = "none"; cardEl.style.cursor = "grabbing";
}

function onDM(e) {
  if (!isDrag) return;
  e.preventDefault();
  const x = gX(e); dragOff = x - dragStartX;
  cardEl.style.transform = "translateX("+dragOff+"px) rotate("+(dragOff*0.05)+"deg)";
  const isLeft = dragOff < -15, isRight = dragOff > 15;
  czL.classList.toggle("highlight-left", isLeft);
  czR.classList.toggle("highlight-right", isRight);
  // Dynamic opacity based on drag distance
  const cl = document.getElementById("ce-head-l");
  const cr = document.getElementById("ce-head-r");
  if (cl) cl.style.opacity = isLeft ? Math.min(1, Math.abs(dragOff) / SWIPE * 1.2) : "0";
  if (cr) cr.style.opacity = isRight ? Math.min(1, Math.abs(dragOff) / SWIPE * 1.2) : "0";
}

function onDE() {
  if (!isDrag) return;
  isDrag = false; cardEl.style.cursor = "grab";
  czL.classList.remove("highlight-left"); czR.classList.remove("highlight-right");
  document.getElementById("ce-head-l").style.opacity = "0";
  document.getElementById("ce-head-r").style.opacity = "0";
  if (Math.abs(dragOff) > SWIPE) {
    const d = dragOff < 0 ? "left" : "right";
    cardEl.style.transition = "none";
    cardEl.style.transform = "";
    cardEl.style.opacity = "";
    setTimeout(() => choose(d), 50);
  } else {
    cardEl.style.transition = "all 0.3s ease";
    cardEl.style.transform = ""; cardEl.style.opacity = "1";
  }
}

cardEl.addEventListener("mousedown", onDS);
document.addEventListener("mousemove", onDM);
document.addEventListener("mouseup", onDE);
cardEl.addEventListener("touchstart", onDS, {passive:true});
document.addEventListener("touchmove", onDM, {passive:false});
document.addEventListener("touchend", onDE);

// ══════ INFANCIA: SWIPE ══════
let chDragStartX, chIsDrag;
const chCard = document.getElementById("ch-card");
function chDS(e) {
  if (isAnim) return;
  const isTouch = e.type.startsWith("touch");
  chIsDrag = true; chDragStartX = isTouch ? e.touches[0].clientX : e.clientX;
  chCard.style.transition = "none";
}
function chDM(e) {
  if (!chIsDrag) return;
  if (e.type.startsWith("touch")) e.preventDefault();
  const x = e.type.startsWith("touch") ? e.touches[0].clientX : e.clientX;
  const off = x - chDragStartX;
  chCard.style.transform = "translateX("+off+"px) rotate("+(off*0.04)+"deg)";
}
function chDE() {
  if (!chIsDrag) return;
  chIsDrag = false;
  const off = parseFloat(chCard.style.transform?.match(/translateX\(([-\d.]+)/)?.[1] || "0");
  chCard.style.transition = "all 0.3s ease";
  chCard.style.transform = "";
  if (Math.abs(off) > SWIPE) { setTimeout(chSwipe, 50); }
}
if (chCard) {
  chCard.addEventListener("mousedown", chDS);
  document.addEventListener("mousemove", chDM);
  document.addEventListener("mouseup", chDE);
  chCard.addEventListener("touchstart", chDS, {passive:true});
  document.addEventListener("touchmove", chDM, {passive:false});
  document.addEventListener("touchend", chDE);
}

// ══════ CIGARRO ══════
document.getElementById("cigarette-btn").addEventListener("click", function(e) {
  const rect = this.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top;

  for (let i = 0; i < 5; i++) {
    const p = document.createElement("div");
    p.className = "smoke-particle";
    p.style.left = (cx + (Math.random()-0.5)*20) + "px";
    p.style.top = (cy - Math.random()*10) + "px";
    p.style.animationDelay = (i * 0.15) + "s";
    p.style.background = `rgba(180,180,180,${0.15 + Math.random()*0.15})`;
    const size = 4 + Math.random() * 6;
    p.style.width = size + "px";
    p.style.height = size + "px";
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 2500);
  }

  if (isNight && substances < 100) {
    substances = Math.min(100, substances + 3);
    updateSubstancesBar();
  }
});

// ══════ INHALAR ══════
document.getElementById("inhale-btn").addEventListener("click", inhale);

// ══════ IRSE A CASA ══════
document.getElementById("leave-btn").addEventListener("click", leaveNight);

// ══════ INICIO ══════
document.addEventListener("DOMContentLoaded", function() {
  AudioMan.playAmbient('menu');
});

// ══════ CLICK GLOBAL: sonido para botones ══════
document.addEventListener("click", function(e) {
  if (e.target.closest("button")) AudioMan.click();
});
