import sharp from 'sharp';
// Approved AI-assisted photographic edit. Preserve its native resolution and colors.
// The desktop uses the original committed WebP directly; only a smaller mobile variant is generated.
await sharp('public/photos/hero-approved-clouds.webp')
 .resize({width:960,withoutEnlargement:true,kernel:'lanczos3'})
 .webp({quality:93,effort:5}).toFile('public/photos/hero-approved-clouds-960.webp');
console.log('Responsive cover generated, with no additional grading or upscaling.');
