// 빌드 후 공개 페이지를 정적 HTML로 만들어 검색엔진·AI 검색이 JavaScript 없이도 내용을 읽을 수 있게 합니다.
// 또한 sitemap.xml 을 공개 라우트 목록에서 생성합니다.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, PUBLIC_ROUTES, BUSINESS_AREAS, FAQS, SITE } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const build = (url, attr) => {
  const { html, head } = render(url);
  return template
    .replace('<!--app-head-->', head)
    .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-prerendered="${attr}">${html}</div>`);
};

const write = (rel, content) => {
  const file = path.join(dist, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  console.log(`  prerendered ${rel}`);
};

for (const r of PUBLIC_ROUTES) {
  const page = build(r.path, r.path);
  if (r.path === '/') {
    write('index.html', page);
    write('home/index.html', page);
  } else {
    write(`${r.path.slice(1)}/index.html`, page);
    write(`${r.path.slice(1)}.html`, page);
  }
}
write('404.html', build('/404', '/404'));

const today = new Date().toISOString().slice(0, 10);
const site = 'https://www.aicnsl.com';
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PUBLIC_ROUTES.filter((r) => !r.noindex).map(
  (r) => `  <url>
    <loc>${site}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
console.log('  wrote sitemap.xml');

// llms.txt: AI 검색·답변 서비스가 회사 정보를 정확히 요약할 수 있도록 제공하는 안내 문서
const llms = `# ${SITE.name} (${SITE.legalName})

> ${SITE.description}

AICNSL의 솔루션은 의료적 진단이나 치료를 하지 않는 보조 도구이며, 최종 판단은 전문 인력이 합니다. 일부 솔루션은 연구개발 및 실증 단계에 있습니다.

## 주요 페이지
${PUBLIC_ROUTES.filter((r) => !r.noindex).map((r) => `- [${r.crumb || '홈'}](${site}${r.path}): ${r.description}`).join('\n')}

## 사업 분야
${BUSINESS_AREAS.map((b) => `- **${b.name} (${b.en})**: ${b.summary}`).join('\n')}

## 자주 묻는 질문
${FAQS.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## 문의
- 도입·협력 문의: ${site}/inquiry
- 이메일: ${SITE.contactEmail}
`;
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);
console.log('  wrote llms.txt');

fs.rmSync(ssrDir, { recursive: true, force: true });
