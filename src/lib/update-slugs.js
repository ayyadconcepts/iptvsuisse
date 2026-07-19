const fs = require('fs');
const path = require('path');

const libDir = __dirname;
const articleDirs = ['articles', 'articles-de', 'articles-it', 'articles-en'];

function slugify(text) {
  return text.toString().toLowerCase()
    .normalize('NFD') // separate accents
    .replace(/[\u0300-\u036f]/g, '') // remove accents
    .replace(/\s+/g, '-')           // Replace spaces with -
    .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
    .replace(/\-\-+/g, '-')         // Replace multiple - with single -
    .replace(/^-+/, '')             // Trim - from start of text
    .replace(/-+$/, '');            // Trim - from end of text
}

articleDirs.forEach(dir => {
  const fullDir = path.join(libDir, dir);
  const files = fs.readdirSync(fullDir).filter(f => f.endsWith('.ts') && f !== 'cta.ts');
  
  files.forEach(file => {
    const filePath = path.join(fullDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Extract title properly capturing the quote char
    const titleMatch = content.match(/title:\s*(["'])(.*?)\1/);
    if (titleMatch) {
      let rawTitle = titleMatch[2];
      // remove anything in parentheses (e.g., "(Comparatif 2024)") for cleaner slugs
      rawTitle = rawTitle.replace(/\s*\(.*?\)\s*/g, '');
      const newSlug = slugify(rawTitle);
      const originalSlug = file.replace('.ts', '');
      
      // Remove any existing originalSlug line to avoid duplicates
      content = content.replace(/\s*originalSlug:\s*['"].*?['"],?/g, '');
      
      // Update slug and inject originalSlug
      content = content.replace(/slug:\s*['"].*?['"],?/, `slug: '${newSlug}',\n  originalSlug: '${originalSlug}',`);
      
      fs.writeFileSync(filePath, content);
      console.log(`Updated ${file} in ${dir} -> new slug: ${newSlug}`);
    }
  });
});
