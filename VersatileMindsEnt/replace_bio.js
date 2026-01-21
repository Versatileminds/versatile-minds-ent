const fs = require('fs');

const content = fs.readFileSync('record_label_site.html', 'utf-8');

// Use the actual right single quotation mark (U+2019) that's in the file
const old_bio = "bio: 'The mastermind shaping VME\u2019s sound and strategy—production, management, and promotion under one roof.',";
const new_bio = "bio: 'Beanut is the embodiment of Versatile Minds Entertainment\\'s mission—creative ownership, cultural truth, and generational vision. Raised in Louisiana, shaped in Detroit, and now based in Ohio, Beanut\\'s journey reflects the sound, struggle, and soul of multiple regions. That diversity is embedded in everything he touches. He is not just an artist, but a manager, producer, creative architect, and serial entrepreneur who understands music as both culture and business. As an artist, Beanut blends hip hop, R&B, Southern soul, reggae, and experimental sounds into music that speaks to love, resilience, wealth consciousness, and community empowerment. As a producer, he develops records from concept to completion, leveraging both traditional musicianship and cutting-edge AI tools to push creative boundaries while maintaining authenticity. Beyond the studio, Beanut serves as a manager and strategist, guiding artists through branding, content strategy, distribution, and long-term career planning. His focus is not on short-term clout, but on ownership, sustainability, and legacy. In addition to music, Beanut is a cereal entrepreneur, applying the same creativity and discipline from entertainment into consumer brands—proving that artistry and entrepreneurship are not separate paths, but parallel ones. His ventures reflect a broader philosophy: build assets, tell your story, and control your narrative. At VME, Beanut is the connective force—bridging art, business, and innovation. Whether developing talent, producing records, or building brands, his work is driven by one principle: Versatility isn\\'t optional—it\\'s survival.',";

if (content.includes(old_bio)) {
  const newContent = content.replace(old_bio, new_bio);
  fs.writeFileSync('record_label_site.html', newContent, 'utf-8');
  console.log('✓ Replacement successful!');
} else {
  console.log('✗ Old bio string not found');
  const lines = content.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('mastermind shaping VME')) {
      console.log(`Found similar text at line ${i+1}`);
    }
  }
}
