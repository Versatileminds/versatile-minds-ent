const fs = require('fs');

const content = fs.readFileSync('record_label_site.html', 'utf-8');
const lines = content.split('\n');

for (let i = 1130; i < 1140; i++) {
  if (lines[i].includes('mastermind')) {
    console.log(`Line ${i+1}:`);
    console.log(JSON.stringify(lines[i]));
    // Show hex codes for the quote characters
    const match = lines[i].match(/VME(.)/);
    if (match) {
      console.log(`Character after VME: ${match[1]} (Unicode: U+${match[1].charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')})`);
    }
    break;
  }
}
