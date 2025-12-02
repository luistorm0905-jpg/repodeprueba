const data = {
  salados: {
    titulo: "Platillos Salados",
    descripcion: `
      La cocina salada francesa combina tradición, sofisticación y el uso de ingredientes frescos de cada región. 
      Entre sus platos más emblemáticos se encuentra el Boeuf Bourguignon, un estofado de res cocinado lentamente con vino tinto; 
      el Coq au Vin, pollo guisado en vino con champiñones y hierbas; y la Ratatouille, un colorido guiso provenzal de verduras.
      La Quiche Lorraine, una tarta salada a base de huevos, crema y panceta, refleja la versatilidad de la repostería francesa. 
      Por otro lado, el Cassoulet, un guiso del sur con frijoles, pato y embutidos, muestra la riqueza rústica de la cocina tradicional.
    `,
    platillos: [
      {
        id: "ratatouille",
        nombre: "Ratatouille",
        descripcion: "Un colorido guiso provenzal de berenjena, calabacín, pimientos y tomate.",
        imagen: "../images/platillos/ratatouille.jpg",
        ingredientes: [
          "1 berenjena grande",
          "2 calabacines (zucchinis)",
          "1 pimentón rojo",
          "1 pimentón amarillo",
          "1 cebolla blanca grande",
          "2 tomates maduros",
          "3 dientes de ajo",
          "4 cucharadas de aceite de oliva",
          "1 ramita de tomillo fresco",
          "1 hoja de laurel",
          "Sal y pimienta al gusto"
        ],
        preparacion: [
          "Lava y corta todas las verduras en rodajas finas o en cubos.",
          "En una sartén grande, sofríe la cebolla y el ajo con aceite de oliva.",
          "Añade los pimientos y cocina unos minutos hasta que se ablanden.",
          "Agrega la berenjena y el calabacín, mezclando bien.",
          "Incorpora los tomates, el tomillo y el laurel.",
          "Deja cocinar a fuego lento 30–40 minutos, removiendo ocasionalmente.",
          "Rectifica la sazón con sal y pimienta antes de servir."
        ],
        galeria: [
          "../images/platillos/rat1.jpeg",
          "../images/platillos/rat2.jpeg",
          "../images/platillos/rat3.jpg"
        ]
      },
      {
        id: "boeuf",
        nombre: "Boeuf Bourguignon",
        descripcion: "Estofado de res cocinado lentamente con vino tinto, zanahorias y champiñones.",
        imagen: "../images/platillos/boeuf.webp",
        ingredientes: [
          "1 kg de carne de res para guisar",
          "150 g de tocino",
          "3 zanahorias",
          "2 cebollas",
          "2 dientes de ajo",
          "500 ml de vino tinto",
          "500 ml de caldo de carne",
          "200 g de champiñones",
          "2 cucharadas de harina",
          "2 cucharadas de aceite",
          "Tomillo, laurel, sal y pimienta"
        ],
        preparacion: [
          "Corta la carne en cubos y sella en aceite.",
          "Añade el tocino, zanahorias, cebolla y ajo, sofríe unos minutos.",
          "Agrega la harina y mezcla bien.",
          "Vierte el vino y el caldo, añade hierbas aromáticas.",
          "Cocina a fuego lento durante 2–3 horas.",
          "Añade los champiñones al final y deja cocinar 15 minutos más."
        ],
        galeria: [
          "../images/platillos/boeuf1.jpg",
          "../images/platillos/boeuf2.jpg"
        ]
      },
      {
        id: "coqauvin",
        nombre: "Coq au Vin",
        descripcion: "Pollo guisado en vino tinto con champiñones, panceta y hierbas provenzales.",
        imagen: "../images/platillos/coqauvin.jpg",
        ingredientes: [
          "1 pollo troceado",
          "150 g de panceta",
          "200 g de champiñones",
          "2 zanahorias",
          "2 cebollas pequeñas",
          "3 dientes de ajo",
          "500 ml de vino tinto",
          "2 cucharadas de harina",
          "Aceite de oliva, sal, pimienta y laurel"
        ],
        preparacion: [
          "Dora el pollo en aceite y retíralo.",
          "Añade la panceta, cebolla, ajo y zanahoria, sofríe unos minutos.",
          "Reincorpora el pollo, agrega harina y mezcla bien.",
          "Añade el vino y hierbas, deja hervir.",
          "Cocina a fuego lento 1–2 horas.",
          "Agrega champiñones al final y cocina 15 minutos más."
        ],
        galeria: [
          "../images/platillos/coq1.jpeg",
          "../images/platillos/coq2.jpg"
        ]
      },
      {
        id: "quiche",
        nombre: "Quiche Lorraine",
        descripcion: "Tarta salada de huevos, crema y panceta.",
        imagen: "../images/platillos/quiche.jpg",
        ingredientes: [
          "1 base de masa quebrada",
          "200 g de panceta",
          "200 ml de nata o crema de leche",
          "3 huevos",
          "100 g de queso rallado",
          "Nuez moscada, sal y pimienta"
        ],
        preparacion: [
          "Prehornea la masa a 180°C durante 10 minutos.",
          "Fríe la panceta hasta que esté dorada.",
          "Bate los huevos con la nata, el queso y especias.",
          "Coloca la panceta sobre la masa y vierte la mezcla.",
          "Hornea a 180°C durante 30–35 minutos."
        ],
        galeria: [
          "../images/platillos/quiche1.webp",
          "../images/platillos/quiche2.jpg"
        ]
      },
      {
        id: "cassoulet",
        nombre: "Cassoulet",
        descripcion: "Un guiso del sur con frijoles, pato y embutidos. Receta rústica y abundante.",
        imagen: "../images/platillos/cassoulet.jpg",
        ingredientes: [
          "500 g de frijoles blancos",
          "2 muslos de pato confitado",
          "200 g de salchichas",
          "200 g de panceta",
          "2 zanahorias",
          "2 cebollas",
          "4 dientes de ajo",
          "1 ramita de tomillo",
          "1 hoja de laurel",
          "Sal y pimienta"
        ],
        preparacion: [
          "Deja los frijoles en remojo toda la noche.",
          "Cocina los frijoles con hierbas hasta que estén tiernos.",
          "Dora el pato, las salchichas y la panceta.",
          "Añade cebolla, ajo y zanahoria.",
          "Mezcla todo en una cazuela y hornea a 160°C durante 2 horas."
        ],
        galeria: [
          "../images/platillos/cassoulet1.avif",
          "../images/platillos/cassoulet2.webp"
        ]
      },
      {
        id: "soupe",
        nombre: "Soupe à l’oignon",
        descripcion: "Sopa de cebolla caramelizada gratinada con queso y pan tostado.",
        imagen: "../images/platillos/soupe.jpeg",
        ingredientes: [
          "5 cebollas grandes",
          "2 cucharadas de mantequilla",
          "1 litro de caldo de carne",
          "1 vaso de vino blanco",
          "Baguette en rebanadas",
          "200 g de queso Gruyère rallado",
          "Sal y pimienta"
        ],
        preparacion: [
          "Corta las cebollas en juliana y sofríelas en mantequilla.",
          "Añade el vino y deja reducir.",
          "Agrega el caldo y cocina 30 minutos.",
          "Sirve en cazuelas, coloca pan y queso encima.",
          "Gratina al horno hasta que el queso se dore."
        ],
        galeria: [
          "../images/platillos/soupe1.jpeg",
          "../images/platillos/soupe2.jpeg"
        ]
      }
    ]
  },

  dulces: {
    titulo: "Platillos Dulces",
    descripcion: `
      La repostería francesa es reconocida en todo el mundo por su delicadeza, creatividad y refinada técnica. Entre sus postres más emblemáticos
      destacan los croissants, símbolo de la panadería francesa por su textura hojaldrada y su sabor mantequilloso; los macarons, pequeños y 
      coloridos dulces de almendra rellenos de crema o ganache; y las crêpes, versátiles preparaciones que pueden disfrutarse con rellenos dulces 
      o salados. La tarte Tatin, una tarta invertida de manzanas caramelizadas, refleja la tradición hogareña de la repostería francesa, mientras que el éclair, 
      relleno de crema y cubierto de chocolate, muestra el refinamiento de la pastelería parisina. Por su parte, el mille-feuille, con capas de hojaldre y crema pastelera, 
      destaca por su elegancia y complejidad en la preparación. Estos postres no solo deleitan al paladar, sino que representan la identidad cultural de Francia, convirtiéndose 
      en símbolos de su historia culinaria y en referentes de la alta repostería a nivel mundial.
    `,
    platillos: [
      {
        id: "macarons",
        nombre: "Macarons",
        descripcion: "Pequeños y coloridos dulces elaborados con harina de almendra y rellenos de crema o ganache.",
        imagen: "../images/platillos/macarons.jpg",
        ingredientes: [
          "200 g de harina de almendra",
          "200 g de azúcar glass",
          "3 claras de huevo",
          "50 g de azúcar",
          "Colorantes alimenticios",
          "Relleno de ganache o crema"
        ],
        preparacion: [
          "Tamiza la harina de almendra y el azúcar glass.",
          "Monta las claras con azúcar hasta formar merengue.",
          "Mezcla suavemente con los secos.",
          "Coloca en manga pastelera y forma círculos.",
          "Deja reposar 30 minutos.",
          "Hornea a 150°C durante 12–15 minutos.",
          "Rellena con ganache o crema."
        ],
        galeria: [
          "../images/platillos/mac1.jpg",
          "../images/platillos/mac2.webp"
        ]
      },
      {
        id: "crepes",
        nombre: "Crêpes",
        descripcion: "Versátiles preparaciones francesas que pueden disfrutarse con rellenos dulces o salados.",
        imagen: "../images/platillos/crepes.jpeg",
        ingredientes: [
          "250 g de harina",
          "3 huevos",
          "500 ml de leche",
          "50 g de mantequilla derretida",
          "1 pizca de sal"
        ],
        preparacion: [
          "Bate los huevos con la harina y la leche hasta obtener una mezcla homogénea.",
          "Agrega la mantequilla y la sal.",
          "Deja reposar la mezcla 30 minutos.",
          "Cocina en una sartén engrasada, vertiendo una fina capa de masa.",
          "Rellena con dulce o salado según prefieras."
        ],
        galeria: [
          "../images/platillos/crepes1.jpg",
          "../images/platillos/crepes2.jpg"
        ]
      },
      {
        id: "tarte",
        nombre: "Tarte Tatin",
        descripcion: "Tarta invertida de manzanas caramelizadas.",
        imagen: "../images/platillos/tatin.jpeg",
        ingredientes: [
          "6 manzanas",
          "100 g de mantequilla",
          "200 g de azúcar",
          "1 base de masa quebrada"
        ],
        preparacion: [
          "Pela y corta las manzanas en gajos.",
          "Carameliza el azúcar con mantequilla.",
          "Añade las manzanas y cocina unos minutos.",
          "Coloca la masa encima y hornea a 180°C durante 30 minutos.",
          "Desmolda volteando la tarta."
        ],
        galeria: [
          "../images/platillos/tatin1.webp",
          "../images/platillos/tatin2.webp"
        ]
      },
      {
        id: "eclair",
        nombre: "Éclair",
        descripcion: "Pastel alargado relleno de crema y cubierto de chocolate.",
        imagen: "../images/platillos/eclair.jpeg",
        ingredientes: [
          "125 ml de agua",
          "125 ml de leche",
          "100 g de mantequilla",
          "150 g de harina",
          "4 huevos",
          "Crema pastelera",
          "Chocolate para cubrir"
        ],
        preparacion: [
          "Hierve agua, leche y mantequilla.",
          "Agrega la harina de golpe y mezcla hasta formar una masa.",
          "Añade los huevos uno a uno.",
          "Coloca en manga pastelera y forma tiras.",
          "Hornea a 200°C durante 20–25 minutos.",
          "Rellena con crema pastelera y cubre con chocolate."
        ],
        galeria: [
          "../images/platillos/eclair1.webp",
          "../images/platillos/eclair2.jpg"
        ]
      },
      {
        id: "mille",
        nombre: "Mille-feuille",
        descripcion: "Hojaldre con capas de crema pastelera.",
        imagen: "../images/platillos/mille.jpeg",
        ingredientes: [
          "3 láminas de hojaldre",
          "500 ml de leche",
          "4 yemas de huevo",
          "100 g de azúcar",
          "50 g de harina de maíz (maicena)",
          "Azúcar glass"
        ],
        preparacion: [
          "Hornea las láminas de hojaldre hasta que estén doradas.",
          "Prepara la crema pastelera con leche, yemas, azúcar y maicena.",
          "Monta el postre alternando capas de hojaldre y crema.",
          "Espolvorea azúcar glass por encima."
        ],
        galeria: [
          "../images/platillos/mille1.jpg",
          "../images/platillos/mille2.jpg"
        ]
      }
    ]
  }
};