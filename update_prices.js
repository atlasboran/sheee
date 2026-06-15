const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/lib/data/products.ts');
let content = fs.readFileSync(filePath, 'utf8');

content = content.replace(/price: \d+,/g, 'price: 399,');
content = content.replace(/oldPrice: \d+,/g, 'oldPrice: 599,');

fs.writeFileSync(filePath, content);
console.log('Prices updated successfully!');
