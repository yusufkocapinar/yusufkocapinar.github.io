/**
 * Kısa satır içi biçim: *italik* ve [bağlantı](/adres/).
 * Şimdi sayfasındaki maddeler gibi tek satırlık metinler için.
 */
const kacis = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function satir(metin: string): string {
  return kacis(metin)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" class="it" style="color:var(--imza)">$1</a>')
    .replace(/\*([^*]+)\*/g, '<span class="it">$1</span>');
}
