// Filtro de visitas: o painel só guarda e mostra gente de verdade, no Brasil.
// Robôs, servidores de nuvem e acessos de fora do Brasil são descartados.

// Navegadores automáticos e robôs que se identificam.
export const ROBO_UA = /bot\b|bot\/|crawl|spider|slurp|scrapy|python|curl|wget|httpclient|okhttp|go-http|java\/|axios|node-fetch|headless|phantom|puppeteer|playwright|selenium|lighthouse|pagespeed|gtmetrix|pingdom|uptime|monitor|preview|facebookexternalhit|whatsapp|telegram|discord|slack|linkedinbot|embedly|bingpreview|semrush|ahrefs|mj12|dotbot|petalbot|bytespider|yandex|baidu|censys|shodan|zgrab|nmap|masscan|netcraft|expanse|scan/i;

// Redes de data center e nuvem: quem acessa daqui é servidor, não pessoa.
// (Apple, Akamai, Cloudflare e Fastly ficam de fora porque o iPhone usa essas
// redes no "Retransmissão Privada do iCloud", que é gente de verdade.)
export const DATACENTER = /amazon|aws\b|google llc|google cloud|microsoft|azure|digitalocean|ovh|hetzner|linode|oracle|m247|datacamp|choopa|vultr|constant company|leaseweb|contabo|hostinger|locaweb|kinghost|scaleway|online s\.a\.s|alibaba|tencent|huawei cloud|facebook|meta platforms|censys|shodan|hurricane electric|cogent|g-core|gcore|psychz|quadranet|colocrossing|hostroyale|server|hosting|datacenter|data center|cloud/i;

export function ehRobo(ua) {
  return !ua || ua.length < 30 || ROBO_UA.test(ua);
}

const RELAY = /apple|akamai technologies|cloudflare|fastly/i;

export function ehDatacenter(org) {
  if (!org || RELAY.test(org)) return false;
  return DATACENTER.test(org);
}

// Visita vale se é do Brasil, não é robô e não vem de data center.
// Link personalizado (?para=) vale mesmo de fora: foi você que mandou.
export function visitaValida({ pais, org, ua, para }) {
  if (ehRobo(ua)) return false;
  if (ehDatacenter(org)) return false;
  if (para) return true;
  return pais === 'BR';
}
