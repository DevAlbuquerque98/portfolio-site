// Endereço oficial: https://ess.dev.br
// Quem entrar por portfolio.ess.dev.br ou www.ess.dev.br é levado para lá (301),
// mantendo o caminho e os parâmetros (ex.: ?para=empresa).
const OFICIAL = 'ess.dev.br';
const REDIRECIONAR = new Set(['portfolio.ess.dev.br', 'www.ess.dev.br']);

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (REDIRECIONAR.has(url.hostname)) {
    url.hostname = OFICIAL;
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
  return next();
}
