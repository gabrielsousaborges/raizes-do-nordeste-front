var UNIDADES = [
  { id: "sp", nome: "São Paulo – Aricanduva" },
  { id: "rec", nome: "Recife – Boa Viagem" },
  { id: "sal", nome: "Salvador – Pelourinho" },
  { id: "for", nome: "Fortaleza – Meireles" }
];

var ITENS = [
  { id: 1,  nome: "Cuscuz recheado", img: "img/cuscuz-recheado.svg",   desc: "Carne de sol e queijo coalho", preco: 22.90, cat: "Pratos",     unidades: ["sp", "rec", "sal", "for"] },
  { id: 2,  nome: "Tapioca de carne", img: "img/tapioca-de-carne.svg",  desc: "Carne de sol desfiada",        preco: 14.00, cat: "Lanches",    unidades: ["sp", "rec", "sal", "for"] },
  { id: 3,  nome: "Baião de dois", img: "img/baiao-de-dois.svg",     desc: "Com queijo e manteiga de garrafa", preco: 29.90, cat: "Pratos", unidades: ["sp", "rec", "sal", "for"] },
  { id: 4,  nome: "Cartola", img: "img/cartola.svg",           desc: "Banana, queijo e canela",      preco: 16.50, cat: "Sobremesas", unidades: ["sp", "rec"] },
  { id: 5,  nome: "Acarajé", img: "img/acaraje.svg",           desc: "Com vatapá e camarão",         preco: 18.00, cat: "Lanches",    unidades: ["sal"] },
  { id: 6,  nome: "Macaxeira frita", img: "img/macaxeira-frita.svg",   desc: "Porção para dividir",          preco: 19.00, cat: "Lanches",    unidades: ["sp", "rec", "sal", "for"] },
  { id: 7,  nome: "Caldo de feijão", img: "img/caldo-de-feijao.svg",   desc: "Com torradinhas",              preco: 15.00, cat: "Pratos",     unidades: ["sp", "rec", "for"] },
  { id: 8,  nome: "Suco de cajá", img: "img/suco-de-caja.svg",      desc: "Copo de 400 ml",               preco: 9.00,  cat: "Bebidas",    unidades: ["sp", "rec", "sal", "for"] },
  { id: 9,  nome: "Água de coco", img: "img/agua-de-coco.svg",      desc: "Gelada, direto do coco",       preco: 8.00,  cat: "Bebidas",    unidades: ["sp", "rec", "sal", "for"] },
  { id: 10, nome: "Bolo de rolo", img: "img/bolo-de-rolo.svg",      desc: "Fatia com goiabada",           preco: 12.00, cat: "Sobremesas", unidades: ["sp", "rec", "sal", "for"] },
  { id: 11, nome: "Peixada cearense", img: "img/peixada-cearense.svg",  desc: "Peixe, legumes e pirão",       preco: 38.00, cat: "Pratos",     unidades: ["for"] },
  { id: 12, nome: "Moqueca baiana", img: "img/moqueca-baiana.svg",    desc: "Com arroz e farofa",           preco: 42.00, cat: "Pratos",     unidades: ["sal"] }
];

var CUPONS = { "RAIZES10": 0.10 };
