const certs = [
  { name: 'Python', url: 'https://www.dicoding.com/certificates/0LZ05KVONX65' },
  { name: 'Software Dev Starter', url: 'https://www.dicoding.com/certificates/72ZDJ730LZYW' },
  { name: 'Programming Logic 101', url: 'https://www.dicoding.com/certificates/QLZ99R03MZ5D' },
  { name: 'Git & GitHub', url: 'https://www.dicoding.com/certificates/0LZ0YQ85NX65' },
  { name: 'Belajar Dasar AI', url: 'https://www.dicoding.com/certificates/RVZK0LQ0OZD5' },
  { name: 'ML Pemula', url: 'https://www.dicoding.com/certificates/81P2O700NZOY' },
  { name: 'Deep Learning', url: 'https://www.dicoding.com/certificates/L4PQ9QGD2PO1' },
  { name: 'Membangun Sistem ML', url: 'https://www.dicoding.com/certificates/MEPJOGLKLZ3V' },
  { name: 'TAU', url: 'https://testautomationu.applitools.com/certificate/?id=343b439d' },
];

async function checkAll() {
  for (const c of certs) {
    try {
      const res = await fetch(c.url, { 
        redirect: 'follow',
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
        }
      });
      const text = await res.text();
      const hasRizky = /rizky/i.test(text);
      const hasFauzi = /fauzi/i.test(text);
      console.log(`[${c.name}] status=${res.status} Rizky=${hasRizky} Fauzi=${hasFauzi} URL=${res.url}`);
      // Find metadata or title
      const title = text.match(/<title>([^<]+)<\/title>/i);
      const ogTitle = text.match(/<meta\s+property=["']og:title["']\s+content=["']([^"']+)["']/i);
      if (ogTitle) console.log(`   og:title: "${ogTitle[1]}"`);
      else if (title) console.log(`   title: "${title[1]}"`);
    } catch (e) {
      console.log(`[${c.name}] error: ${e.message}`);
    }
  }
}

checkAll();
