const sharp = require('sharp');
const input = 'C:/Users/rroun/.gemini/antigravity/brain/ed63b655-c5e5-4960-b6a9-807dfaa5152a/.user_uploaded/media_1793119376568_851c3419.jpg';

Promise.all([
  sharp(input).toFile('public/logo.png').then(() => console.log('logo.png done')),
  sharp(input).resize(192, 192).toFile('src/app/icon.png').then(() => console.log('icon.png done')),
  sharp(input).resize(180, 180).toFile('src/app/apple-icon.png').then(() => console.log('apple-icon.png done')),
]).then(() => console.log('All images updated successfully!'));
