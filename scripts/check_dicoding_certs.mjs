async function check(code) {
  const url = `https://dicoding.com/certificates/${code}`;
  const res = await fetch(url, { redirect: 'follow' });
  const text = await res.text();
  const hasFauzi = /fauzi/i.test(text);
  const hasRizky = /rizky/i.test(text);
  const finalUrl = res.url;
  
  // Extract recipient or certificate details
  const nameMatch = text.match(/diberikan kepada[\s\S]*?class="[^"]*font-weight-bold[^"]*"[^>]*>([\s\S]*?)<\/h\d>/i) 
    || text.match(/<h2[^>]*class="[^"]*user-name[^"]*"[^>]*>([\s\S]*?)<\/h2>/i)
    || text.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i)
    || text.match(/<strong>([\s\S]*?)<\/strong>/i);

  console.log(`CODE: ${code} | FinalURL: ${finalUrl}`);
  console.log(`Has Fauzi: ${hasFauzi} | Has Rizky: ${hasRizky}`);
  
  // Find lines with names
  const snippet = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const m = snippet.match(/(?:diberikan kepada|kelulusan|sertifikat ini diberikan kepada|nama)[:\s]*([a-zA-Z\s]{3,40})/i);
  if (m) console.log(`Matched name snippet: "${m[0]}"`);
  
  // Find if Fauzi appears anywhere
  if (hasFauzi) {
    const fauziPos = text.toLowerCase().indexOf('fauzi');
    console.log(`Fauzi snippet: "${text.substring(Math.max(0, fauziPos - 50), fauziPos + 100)}"`);
  }
  if (hasRizky) {
    const rizkyPos = text.toLowerCase().indexOf('rizky');
    console.log(`Rizky snippet: "${text.substring(Math.max(0, rizkyPos - 50), rizkyPos + 100)}"`);
  }
}

const codes = ['N9ZO7914RPG4', 'ERZRL9GYQZYV', 'MEPJMKKRJP3V', 'RVZK0812OZD5'];
for (const c of codes) {
  await check(c);
}
