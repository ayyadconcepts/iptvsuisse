const fs = require('fs');

const files = [
  'src/app/[lang]/page.tsx',
  'src/components/InstallationGuide.tsx',
  'src/components/LandingTemplate.tsx',
  'src/components/OfferCard.tsx',
  'src/components/OffersGrid.tsx',
  'src/components/WhatsAppCTA.tsx',
  'src/components/blog/BlogCTA.tsx'
];

files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  content = content.replace(/getWhatsAppUrl\(([^,]+),\s*([^,]+?)\)/g, 'getWhatsAppUrl($1, $2, lang)');
  fs.writeFileSync(f, content);
  console.log('Updated ' + f);
});
