const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src', 'lib');
const articleFiles = [
  'come-funziona-iptv',
  'comment-activer-iptv',
  'comment-avoir-iptv',
  'comment-fonctionne-l-iptv',
  'en-iyi-iptv-app-hangisi',
  'en-iyi-iptv',
  'est-ce-que-l-iptv-est-legal',
  'guide-ultime-players-apps-iptv',
  'how-to-add-iptv-channels-to-dreambox',
  'how-to-install-iptv',
  'what-is-iptv'
];

function camelCase(str) {
  return str.split('-').map((word, index) => {
    if (index === 0) return word;
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join('');
}

let content = `import { Article } from './articles/cta';\nexport type { Article };\n\n`;

const langs = [
  { folder: 'articles', suffix: 'Fr' },
  { folder: 'articles-de', suffix: 'De' },
  { folder: 'articles-it', suffix: 'It' },
  { folder: 'articles-en', suffix: 'En' }
];

langs.forEach(lang => {
  articleFiles.forEach(file => {
    const varName = camelCase(file) + lang.suffix;
    content += `import { ${camelCase(file)} as ${varName} } from './${lang.folder}/${file}';\n`;
  });
  
  content += `\nexport const articles${lang.suffix}: Article[] = [\n`;
  articleFiles.forEach(file => {
    content += `  ${camelCase(file)}${lang.suffix},\n`;
  });
  content += `];\n\n`;
});

content += `
export const getArticles = (lang: string) => {
  if (lang === 'de') return articlesDe;
  if (lang === 'it') return articlesIt;
  if (lang === 'en') return articlesEn;
  return articlesFr;
};
`;

fs.writeFileSync(path.join(srcDir, 'ressources.ts'), content);
console.log('Generated ressources.ts');
