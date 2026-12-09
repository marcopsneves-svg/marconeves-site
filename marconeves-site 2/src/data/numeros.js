// Números do Marco mostrados no site — mudar AQUI muda em todas as páginas React.
// (As páginas soltas em /public — landing-meta.html e landing-google.html — têm
//  os mesmos números escritos à mão: atualizar lá também.)
export const GOOGLE_PERFIL = 'https://maps.google.com/?cid=5227939923767109054';
export const GOOGLE_NOTA = '5,0';
export const GOOGLE_OPINIOES = 41; // verificado em dez/2026
export const IMOVEIS_ANGARIADOS_VENDIDOS = 30;

export const NUMEROS = [
  { valor: String(IMOVEIS_ANGARIADOS_VENDIDOS), texto: 'Imóveis angariados e vendidos' },
  { valor: GOOGLE_NOTA, texto: `No Google, com ${GOOGLE_OPINIOES} opiniões` },
  { valor: '2 min', texto: 'Para avaliar a sua casa online' },
];
