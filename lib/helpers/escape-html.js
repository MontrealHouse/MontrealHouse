const HTML_SPECIALS = /[&<>"']/g;
const HTML_ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

const escapeHtml = value =>
  String(value).replace(HTML_SPECIALS, character => HTML_ESCAPES[character]);

export { escapeHtml };
