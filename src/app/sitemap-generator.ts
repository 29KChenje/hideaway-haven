import fs from 'fs';

export async function generateSitemap() {
  const urls = ['/', '/rooms', '/about', '/gallery', '/contact', '/amenities', '/attractions', '/testimonials', '/faq'];
  const domain = process.env.NEXT_PUBLIC_APP_URL || 'https://example.com';
  const items = urls.map(u => `<url><loc>${domain}${u}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>`;
  try{ fs.writeFileSync('public/sitemap.xml', xml); }catch(e){ console.error(e); }
}

if(require.main === module){ generateSitemap(); }
