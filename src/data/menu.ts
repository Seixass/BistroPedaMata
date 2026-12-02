/**
 * Cardápio real capturado do Goomer em 02/12/2026.
 * price = null => preço não capturado (exibe "consultar").
 * Fonte da verdade: https://bistro-ipe-da-mata.goomer.app/menu
 */

export type MenuItem = {
  name: string;
  desc?: string;
  price: number | null;
  note?: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  group: "comida" | "bebida";
  intro?: string;
  items: readonly MenuItem[];
  /** CONFIRMAR: categoria exibida de forma parcial. */
  partial?: boolean;
};

export const menu: readonly MenuCategory[] = [
  {
    id: "entradas",
    name: "Entradas",
    group: "comida",
    items: [
      { name: "Filé com fritas", desc: "Filé mignon em cubos, acompanha batata frita.", price: 63.9 },
      { name: "Camarão paixão da mata", desc: "Seis camarões empanados, dourados até a perfeição, com delicado molho de maracujá.", price: 69.9 },
      { name: "Carpaccio", desc: "Carpaccio de carne, acompanhado de torradas.", price: 49.9 },
      { name: "Bruschetta", desc: "Seis unidades de pão italiano com mussarela de búfala, tomate seco e rúcula.", price: 39.9 },
      { name: "Batata frita", desc: "Batata crocante, com molho rosê e catchup.", price: 26.9 },
    ],
  },
  {
    id: "risotos",
    name: "Risotos",
    group: "comida",
    items: [
      { name: "Risoto de camarão", desc: "Camarões salteados, vinho branco, ervas e parmesão. Textura aveludada.", price: 79.9 },
      { name: "Risoto de filé", desc: "Filé mignon grelhado, arroz arbório e parmesão.", price: 74.9 },
      { name: "Risoto Ipê da Mata", desc: "Carne de sol desfiada puxada na manteiga de garrafa, com parmesão.", price: 64.9 },
    ],
  },
  {
    id: "massas",
    name: "Massas",
    group: "comida",
    intro: "Escolha a massa: penne, fettuccine ou espaguete (200 g).",
    items: [
      { name: "Camarão ao molho branco", price: 84.9 },
      { name: "Camarão ao sugo", price: 79.9 },
      { name: "Salmão Ipê da Mata", desc: "Salmão grelhado em crosta de panko, com pesto de manjericão, parmesão, castanha de caju e azeite.", price: 89.9, note: "fettuccine ou espaguete" },
      { name: "Filé ao molho pesto", price: 79.9 },
      { name: "À bolonhesa", desc: "Molho de tomate refogado no azeite com cebola e carne moída.", price: 49.9 },
    ],
  },
  {
    id: "mar",
    name: "Frutos do mar",
    group: "comida",
    items: [
      { name: "Camarão quatro queijos", desc: "Camarões salteados na manteiga, em molho cremoso de quatro queijos.", price: 74.9 },
      { name: "Camarão à parmegiana", desc: "Camarão empanado, molho de tomate, presunto e mussarela. Arroz e fritas ou espaguete ao sugo.", price: 74.9 },
      { name: "Salmão à la meunière", desc: "Salmão, camarão, alcaparras, arroz branco e legumes.", price: 89.9 },
      { name: "Salmão ao molho de maracujá", desc: "Grelhado no azeite, com arroz de brócolis e batatas sauteé.", price: 74.9 },
    ],
  },
  {
    id: "file",
    name: "Filé mignon",
    group: "comida",
    items: [
      { name: "Filé ao molho madeira", desc: "Filé alto grelhado, com arroz e batata frita ou rústica.", price: 69.9 },
      { name: "Filé ao molho parmesão", desc: "Arroz com brócolis e batatas recheadas com bacon.", price: 74.9 },
      { name: "Filé à parmegiana", desc: "Molho de tomate, presunto e mussarela. Arroz e batatas fritas.", price: 64.9 },
    ],
  },
  {
    id: "dois",
    name: "Para duas pessoas",
    group: "comida",
    items: [
      { name: "Picanha importada", desc: "Grelhada, com arroz, feijão tropeiro, vinagrete e farofa.", price: 198.9 },
      { name: "Salmão à la meunière", desc: "Salmão, camarão, alcaparras, arroz branco e legumes.", price: 169.9 },
      { name: "Salmão ao molho de maracujá", desc: "Arroz de brócolis e batatas sauteé.", price: 138.89 },
      { name: "Peixada Ipê da Mata", desc: "Peixe e camarões selecionados, com arroz branco e pirão da casa.", price: 149.9 },
      { name: "Carne de sol", desc: "Com lâminas de cebola e queijo coalho. Arroz, feijão tropeiro, vinagrete e farofa.", price: 149.9 },
      { name: "Filé ao molho parmesão", desc: "Arroz com brócolis e batatas recheadas com bacon.", price: 146.8 },
      { name: "Filé ao molho madeira", desc: "Arroz e batata frita ou rústica.", price: 138.8 },
      { name: "Filé à parmegiana", desc: "Molho de tomate, presunto e mussarela. Arroz e batatas fritas.", price: 128.9 },
    ],
  },
  {
    id: "guarnicoes",
    name: "Guarnições",
    group: "comida",
    items: [
      { name: "Purê de batata", price: 14.9 },
      { name: "Arroz de brócolis", price: 13.9 },
      { name: "Feijão tropeiro", desc: "Feijão verde, farofa e vinagrete.", price: 13.9 },
      { name: "Arroz branco", price: 12.9 },
    ],
  },
  {
    id: "pizzas",
    name: "Pizzas salgadas",
    group: "comida",
    intro: "Todas com molho de tomate e mussarela.",
    items: [
      { name: "Carne de sol com catupiry", price: 95.9 },
      { name: "Carne de sol", desc: "Queijo coalho e cebola no azeite.", price: 94.9 },
      { name: "Camarão com catupiry", price: 94.9 },
      { name: "Camarão com manjericão", price: 94.9 },
      { name: "Lombo", desc: "Lombo fatiado e catupiry.", price: 92.9 },
      { name: "Frango com catupiry", price: 92.9 },
      { name: "Bacalhau", desc: "Bacalhau no azeite, cebola e azeitona preta.", price: 92.9 },
      { name: "Quatro queijos", desc: "Catupiry, parmesão e gorgonzola.", price: 92.0 },
      { name: "Bacon", price: 86.0 },
      { name: "Atum", desc: "Cebola e pimenta de cheiro.", price: 80.0 },
      { name: "Gorgonzola", desc: "Com manjericão.", price: 80.0 },
      { name: "Calabresa com cebola", desc: "Com ou sem cebola.", price: 78.0 },
      { name: "Marguerita", desc: "Rodelas de tomate e manjericão.", price: 78.0 },
      { name: "Mussarela", price: 78.0 },
      { name: "Brócolis com bacon", price: 75.9 },
      { name: "Brócolis com alho", price: 73.9 },
      { name: "Caipira", desc: "Frango e milho verde.", price: 73.9 },
      { name: "Mista", desc: "Presunto, tomate em rodelas e azeitonas.", price: 73.9 },
      { name: "Milho verde", price: 73.9 },
      { name: "Portuguesa", price: 73.9 },
    ],
  },
  {
    id: "doces",
    name: "Pizzas doces",
    group: "comida",
    items: [
      { name: "Romeu e Julieta", desc: "Goiabada e queijo.", price: 73.9 },
      { name: "Brigadeiro", desc: "Pasta de chocolate e granulado.", price: 73.9 },
      { name: "Churros", desc: "Doce de leite, açúcar e canela.", price: 73.9 },
    ],
  },
  {
    id: "sobremesas",
    name: "Sobremesas",
    group: "comida",
    items: [
      { name: "Torta alemã", desc: "Buttercream com brigadeiro de chocolate branco, chantilly e ganache meio amargo.", price: 29.9 },
      { name: "Torta de limão", desc: "Ganache de leite condensado e chocolate branco, com suspiros e raspas de limão.", price: 29.9 },
      { name: "Petit gateau", desc: "Pequeno bolo de chocolate com casca e recheio cremoso.", price: 27.99 },
      { name: "Brownie com sorvete de creme", price: 26.9 },
      { name: "Mousse de maracujá", price: 12.9 },
      { name: "Mousse de limão", price: 12.9 },
    ],
  },
  {
    id: "drinks",
    name: "Drinks",
    group: "bebida",
    items: [
      { name: "Gin tônica tradicional", desc: "Tanqueray, água tônica, limão, hortelã e limão siciliano.", price: 36.9 },
      { name: "Aperol spritz", desc: "Aperol, espumante brut, Sprite, gelo e laranja.", price: 35.9 },
      { name: "Cosmopolitan", desc: "Vodka Absolut, Cointreau, xarope de cereja, limão e hortelã.", price: 34.9 },
      { name: "Caipifruta com Absolut", desc: "Uva, morango, abacaxi, caju ou kiwi.", price: 32.9 },
      { name: "Gin tônica saborizada", desc: "Gin da casa, xarope de cereja e gengibre.", price: 32.9 },
      { name: "Margarita blue", desc: "Limão, tequila, Curaçao Blue e Cointreau.", price: 32.0 },
      { name: "Margarita", desc: "Tequila, Cointreau, limão, hortelã e açúcar.", price: 31.9 },
      { name: "Soda italiana", desc: "Xarope de maçã verde ou morango. Sem álcool.", price: 29.9 },
      { name: "Caipifruta", desc: "Vodka Orloff ou Smirnoff, com frutas maceradas.", price: 27.9 },
      { name: "Coquetel com álcool", desc: "Vodka, frutas vermelhas, leite condensado e xarope de morango.", price: 25.9 },
      { name: "Coquetel sem álcool", desc: "Frutas vermelhas batidas com leite condensado.", price: 22.9 },
      { name: "Mojito", desc: "Bacardi, hortelã, gelo e água com gás.", price: 19.9 },
      { name: "Caipirinha com Seleta", price: 19.9 },
      { name: "Caipirinha", price: 16.9 },
    ],
  },
  {
    id: "cervejas",
    name: "Cervejas",
    group: "bebida",
    items: [
      { name: "Heineken 600 ml", price: 19.9 },
      { name: "Stella Artois 600 ml", price: 15.9 },
      { name: "Spaten 600 ml", price: 15.9 },
      { name: "Amstel 600 ml", price: 14.9 },
      { name: "Eisenbahn 600 ml", price: 14.4 },
      { name: "Heineken long neck", desc: "Original ou zero.", price: 13.9 },
      { name: "Spaten long neck", price: 9.9 },
      { name: "Sol Premium long neck", price: 9.9 },
      { name: "Amstel Ultra long neck", price: 9.9 },
      { name: "Praya long neck", price: 9.9 },
    ],
  },
  {
    id: "vinhos",
    name: "Vinhos e espumantes",
    group: "bebida",
    partial: true,
    intro: "Rótulos do Brasil, Argentina, Portugal e Chile. Lista parcial: veja a carta completa no Goomer.",
    items: [
      { name: "Ravasqueira (Alentejo)", desc: "Elegante, para cortes nobres e pratos de longa cocção.", price: 300.0 },
      { name: "Casal Garcia (Vinho Verde)", price: 149.0 },
      { name: "Naturelle rosé ou tinto suave", price: 138.0 },
      { name: "Cabriz tinto (Portugal)", price: 128.0 },
      { name: "Casa Perini Aquarela (espumante)", price: 129.0 },
      { name: "Casa Perini Moscatel (espumante)", price: 129.0 },
      { name: "Cosecha Tarapacá (Chile)", price: 115.0 },
      { name: "Trapiche Malbec (Argentina)", price: 110.0 },
      { name: "Gato Negro (Chile)", price: 110.0 },
      { name: "Reservado Malbec (Argentina)", price: 99.0 },
      { name: "Macaw tinto, rosé ou branco", price: 99.0 },
    ],
  },
  {
    id: "outras",
    name: "Sem álcool e doses",
    group: "bebida",
    partial: true,
    intro: "Sucos, refrigerantes, doses e whiskies completos no Goomer.",
    items: [
      { name: "Jarra de suco", desc: "Laranja, limão, cajá, acerola, maracujá, graviola, abacaxi, caju, manga, goiaba ou morango.", price: 28.9 },
      { name: "Copo de suco", price: 10.9 },
      { name: "Café expresso", price: 6.5 },
      { name: "Água sem gás", price: 6.5 },
      { name: "Johnnie Walker Black Label (50 ml)", price: 26.9 },
      { name: "Gin Tanqueray (50 ml)", price: 25.9 },
    ],
  },
];

export const priceRanges: readonly { label: string; range: string }[] = [
  { label: "Entradas", range: "R$ 26,90 a 69,90" },
  { label: "Massas", range: "R$ 49,90 a 89,90" },
  { label: "Filés", range: "R$ 64,90 a 74,90" },
  { label: "Para duas pessoas", range: "R$ 128,90 a 198,90" },
  { label: "Pizzas", range: "R$ 73,90 a 95,90" },
  { label: "Vinhos", range: "R$ 99 a 300" },
];

export const formatBRL = (value: number): string =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
