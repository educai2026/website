export const SITE_TITLE = 'trIA · Questões e simulados no padrão ENEM, criados com o professor';
export const SITE_DESC =
  'A trIA apoia professores a criar questões e simulados no padrão ENEM, com fontes, gabaritos e resoluções à vista. Você revisa, ajusta e assina.';

// Contato direto mostrado na página.
export const CONTATO = {
  email: 'thiago@triaedu.com.br',
  whatsapp: '5582987580789',
  whatsappTexto: '(82)\u00a098758-0789',
};
// Contato principal do site: abre o WhatsApp com a mensagem já escrita.
export const WHATSAPP_URL = `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site da trIA e quero saber mais.')}`;

// Opcionais. Enquanto estiverem vazios, o que dependem deles não aparece no site.
// Contato e responsável pelos dados de contato (aparecem na página /privacidade e no rodapé).
export const PRIVACIDADE = { responsavel: 'higgs.ai', email: 'contato@triaedu.com.br' };
// Código do GoatCounter (contador de visitas sem cookies). Ex.: 'tria' para tria.goatcounter.com.
export const GOATCOUNTER = '';

// Build do mockup (página única para compartilhar): PUBLIC_MOCKUP=1 npm run build
export const MOCKUP = import.meta.env.PUBLIC_MOCKUP === '1';
