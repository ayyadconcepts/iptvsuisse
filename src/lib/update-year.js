const fs = require('fs');
const path = require('path');

const libDir = __dirname;
const articleDirs = ['articles', 'articles-de', 'articles-it', 'articles-en'];

articleDirs.forEach(dir => {
  const fullDir = path.join(libDir, dir);
  const files = fs.readdirSync(fullDir).filter(f => f.endsWith('.ts') && f !== 'cta.ts');
  
  files.forEach(file => {
    const filePath = path.join(fullDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    if (content.includes('2024')) {
      content = content.replace(/2024/g, '2026');
      fs.writeFileSync(filePath, content);
      console.log(`Updated 2024 -> 2026 in ${dir}/${file}`);
    }
  });
});
