/* ============================================================
   PRODUTOS DO SITE — edite só este arquivo.

   Todos os links abaixo já são links de afiliado (s.shopee.com.br),
   gerados no painel Shopee Afiliados em 04/12/2026.

   PARA ADICIONAR UM PRODUTO NOVO:
   1. Abra o painel Shopee Afiliados > "Link personalizado".
   2. Cole o link do produto e clique em "Obter link".
   3. Use o link curto gerado no campo "link" do produto.

   Preços, notas e vendas consultados na Shopee em 04/12/2026.
   ============================================================ */

const IMG = (codigo) => "https://down-br.img.susercontent.com/file/" + codigo;

window.SITE = {
  nome: "Achados do Além",
  slogan: "Os itens mais assombrosos da Shopee. Escolhidos a dedo. Dedo de quem, a gente não sabe.",
  atualizado: "04/12/2026",
};

/* Produto em destaque (o prisma 3D giratório) */
window.DESTAQUE = {
  nome: "Estátua Ghostface — Pânico",
  descricao:
    "Impressa em 3D, feita para vigiar seu setup enquanto você finge que não está com medo. Vem em três versões: Normal, Engraçado e Dupla Perfeita.",
  preco: "45,90",
  precoAte: "74,90",
  nota: "4.9",
  avaliacoes: "32 avaliações",
  vendidos: "85 vendidos",
  modelos: ["Normal", "Engraçado", "Dupla Perfeita"],
  link: "https://s.shopee.com.br/7VIT9Esa1j",
  fotos: [
    IMG("br-11134207-820l8-mqxv8pmuss9388"),
    IMG("br-11134207-820lc-mqxv8pmwledh62"),
    IMG("br-11134207-820m5-mqxv8pmuvldz99"),
    IMG("br-11134207-820ln-mqxv8pmuwzyf3f"),
  ],
};

window.CATEGORIAS = [
  {
    id: "bonecos",
    titulo: "Bonecos & Miniaturas",
    sub: "Pequenos o bastante para caber na estante. Assustadores o bastante para você virar eles de costas à noite.",
    itens: [
      { nome: "Kit Bonecos de Terror — Freddy, Jason, Chucky e Pennywise", preco: "47,92", apartir: true, nota: "4.9", vendidos: "200 avaliações", selo: "Escolha do canal", img: IMG("br-11134207-820m8-mvgzit4ip14z42"), link: "https://s.shopee.com.br/70MCYJuU2e" },
      { nome: "Miniatura Ghostface — Action Figure Pânico", preco: "49,90", nota: "4.9", vendidos: "+1 mil vendidos", selo: "Mais vendido", img: IMG("br-11134207-7r98o-m3gq5g4hn77c4e"), link: "https://s.shopee.com.br/7Afckctqhh" },
      { nome: "Minifigure Filmes de Terror (unidade)", preco: "12,99", nota: "4.9", vendidos: "905 vendidos", selo: "Mais barato", img: IMG("br-11134207-7r98o-m01zlwsyn3y5e0"), link: "https://s.shopee.com.br/6fjM9hvkic" },
      { nome: "Boneco Jason Articulado 6 cm", preco: "25,99", nota: "4.9", vendidos: "891 vendidos", img: IMG("br-11134207-820m4-mt9kjjyr1ukj33"), link: "https://s.shopee.com.br/6q2mM0v7Nf" },
      { nome: "Kit 10 Peças 5 cm — Vilões do Terror", preco: "51,35", nota: "5.0", vendidos: "811 vendidos", selo: "Nota máxima", img: IMG("cn-11134207-7ras8-mamccnc90cs9f1"), link: "https://s.shopee.com.br/1gKgCbv6lK" },
      { nome: "Ghostface “Todo Mundo em Pânico” 10 cm", preco: "25,80", nota: "4.9", vendidos: "427 vendidos", img: IMG("br-11134207-820m1-mvasc3wa9vyae3"), link: "https://s.shopee.com.br/1qe6OuuTQN" },
      { nome: "Ghostface Action Figure — Pânico", preco: "77,86", nota: "4.8", vendidos: "342 vendidos", img: IMG("br-11134207-820l5-msumltnqno5hfb"), link: "https://s.shopee.com.br/gS90lyunA" },
      { nome: "Boneco de Terror Articulado Colecionável", preco: "55,92", nota: "4.8", vendidos: "276 vendidos", img: IMG("br-11134207-820le-mnn8u07gfeo23f"), link: "https://s.shopee.com.br/qlZD4yHSD" },
      { nome: "Pennywise — Action Figure It: A Coisa", preco: "27,00", nota: "4.9", vendidos: "218 vendidos", img: IMG("br-11134207-820lz-ml9y9w0tbz7pba"), link: "https://s.shopee.com.br/114zPNxe7G" },
    ],
  },
  {
    id: "amaldicoados",
    titulo: "Bonecas & Figuras Amaldiçoadas",
    sub: "Annabelle, Samara, Chucky e companhia. Não nos responsabilizamos se mudarem de lugar sozinhos.",
    itens: [
      { nome: "Boneca Annabelle 12 cm — Invocação do Mal", preco: "62,90", nota: "5.0", vendidos: "29 avaliações", selo: "Escolha do canal", img: IMG("br-11134207-820lk-mt38o79gxc7af9"), link: "https://s.shopee.com.br/50b8Ajmt6G" },
      { nome: "Estátua Samara — O Chamado", preco: "34,90", nota: "4.8", vendidos: "407 vendidos", selo: "Mais vendido", img: IMG("br-11134207-7r98o-m2nygwh4q51ve0"), link: "https://s.shopee.com.br/5AuYN2mFlJ" },
      { nome: "Estátua Chucky — Boneco Assassino", preco: "34,93", nota: "4.7", vendidos: "195 vendidos", img: IMG("sg-11134201-824i2-mdw5wzohqbyaa2"), link: "https://s.shopee.com.br/4fyHm7o9mE" },
      { nome: "Clássicos do Terror — Freddy, Jason, Michael e Chucky", preco: "67,93", nota: "4.8", vendidos: "117 vendidos", img: IMG("br-11134207-820lu-mnpfynjjgsn661"), link: "https://s.shopee.com.br/4qHhyQnWRH" },
      { nome: "Annabelle — Estátua Colecionável", preco: "39,99", nota: "4.9", vendidos: "95 vendidos", img: IMG("br-11134201-23010-egix0h3z1amv4e"), link: "https://s.shopee.com.br/4LLRNVpQSC" },
      { nome: "Palhaço Pennywise 15 cm — It: A Coisa", preco: "48,90", nota: "4.9", vendidos: "91 vendidos", img: IMG("br-11134207-81z1k-mgha42rl8yys20"), link: "https://s.shopee.com.br/7AfckinRE7" },
      { nome: "Jigsaw 13 cm Articulado — Jogos Mortais", preco: "49,90", nota: "4.8", vendidos: "58 vendidos", img: IMG("br-11134207-820li-mmko2q754kxyaf"), link: "https://s.shopee.com.br/8fUQXThjBQ" },
      { nome: "Annabelle 6 cm Articulada", preco: "35,00", nota: "5.0", vendidos: "50 vendidos", selo: "Nota máxima", img: IMG("br-11134207-820lx-mle4vt3kz1tz9b"), link: "https://s.shopee.com.br/8pnqjmh5qT" },
      { nome: "Bonecos de Terror 15 cm Detalhados", preco: "48,90", nota: "4.7", vendidos: "47 vendidos", img: IMG("br-11134207-820ma-ms1or6dokbnq42"), link: "https://s.shopee.com.br/907Gw5gSVW" },
    ],
  },
  {
    id: "canecas",
    titulo: "Canecas do Terror",
    sub: "Para tomar café às 3 da manhã, já que dormir depois do vídeo não vai rolar mesmo.",
    itens: [
      { nome: "Caneca Ghostface 3D em Resina — Pânico", preco: "43,99", nota: "5.0", vendidos: "105 avaliações", selo: "Escolha do canal", img: IMG("br-11134207-7r98o-m1lf7escdwy065"), link: "https://s.shopee.com.br/9AQh8OfpAZ" },
      { nome: "Caneca Caveira — O Estranho Mundo de Jack", preco: "114,00", nota: "5.0", vendidos: "+1 mil vendidos", selo: "Mais vendido", img: IMG("3eb49a6872ef040052f505f6386e4495"), link: "https://s.shopee.com.br/gS90mKZO5" },
      { nome: "Caneca Fantasminha Halloween 300 ml", preco: "48,68", nota: "5.0", vendidos: "788 vendidos", selo: "Nota máxima", img: IMG("6b362095dad73c771164c2514493804a"), link: "https://s.shopee.com.br/1BOPbhIfNC" },
      { nome: "Caneca Jason — Sexta-feira 13", preco: "72,00", nota: "5.0", vendidos: "723 vendidos", img: IMG("br-11134207-7qukw-ljojkkujhorn81"), link: "https://s.shopee.com.br/114zPOJIiB" },
      { nome: "Caneca Vilões do Terror na Máquina Mistério + Caixa", preco: "27,92", nota: "4.9", vendidos: "500 vendidos", img: IMG("br-11134201-7r98r-lmdkaapc7gvfb8"), link: "https://s.shopee.com.br/BVsPrMTP2" },
      { nome: "Caneca Chapéu de Bruxa em Porcelana", preco: "85,50", nota: "4.9", vendidos: "257 vendidos", img: IMG("br-11134207-7r98q-lmkxef1cd6iffa"), link: "https://s.shopee.com.br/1CSDYN6k1" },
      { nome: "Caneca Filmes de Terror — Freddy, Chucky e Jason", preco: "25,38", nota: "5.0", vendidos: "192 vendidos", selo: "Mais barata", img: IMG("br-11134207-7r98o-ma4yf25bfhfr4f"), link: "https://s.shopee.com.br/BVsPqRl4v" },
      { nome: "Caneca Jason 3D Pintada à Mão em Porcelana", preco: "63,90", nota: "5.0", vendidos: "114 vendidos", img: IMG("br-11134207-81ztc-mk2jaapxl8n7f4"), link: "https://s.shopee.com.br/LpIc9R7jy" },
      { nome: "Caneca Ghostface Colecionável — Pânico", preco: "46,67", nota: "4.8", vendidos: "106 vendidos", img: IMG("br-11134207-7r98o-lzl82tk1efmdc0"), link: "https://s.shopee.com.br/W8ioSQUP1" },
    ],
  },
];
