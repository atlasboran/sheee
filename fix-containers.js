const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, 'src', 'components');
const appDir = path.join(__dirname, 'src', 'app');

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  const fileName = path.basename(filePath);
  
  // Skip Container.tsx itself and already processed Header.tsx
  if (fileName === 'Container.tsx' || fileName === 'Header.tsx') return;
  
  // Check if file has site-container
  if (!content.includes('site-container')) return;
  
  console.log(`Processing: ${fileName}`);
  
  // Add import for Container if not already there
  if (!content.includes("import Container")) {
    // Find the last import line
    const lines = content.split('\n');
    let lastImportIndex = -1;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith('import ') || lines[i].startsWith('} from')) {
        lastImportIndex = i;
      }
    }
    if (lastImportIndex >= 0) {
      lines.splice(lastImportIndex + 1, 0, 'import Container from "@/components/Container";');
      content = lines.join('\n');
    }
  }
  
  // Replace site-container divs
  // Pattern: <div className="site-container"> -> <Container>
  content = content.replace(/<div className="site-container">/g, '<Container>');
  content = content.replace(/<div className="site-container ([^"]*)">/g, '<Container className="$1">');
  
  // site-container-sm -> Container size="sm"
  content = content.replace(/<div className="site-container-sm">/g, '<Container size="sm">');
  content = content.replace(/<div className="site-container-sm ([^"]*)">/g, '<Container size="sm" className="$1">');
  
  // site-container-md -> Container size="md"
  content = content.replace(/<div className="site-container-md">/g, '<Container size="md">');
  content = content.replace(/<div className="site-container-md ([^"]*)">/g, '<Container size="md" className="$1">');
  
  // Close tags - we need to figure out which </div> matches
  // Since site-container is always a direct child wrapper, the pattern is:
  // <div className="site-container">...content...</div>
  // After replacing the opening tag, we have <Container>...content...</div>
  // We need to find and replace the matching closing </div>
  // This is complex for regex, so let's use a different approach
  
  // Actually, the simpler approach: the old <div> close tags are still </div>
  // We DON'T need to change them since Container renders a div anyway
  // But wait, we changed the opening to <Container> so we need </Container>
  
  // Let's do a manual approach: find each <Container> and match its closing tag
  let result = '';
  let i = 0;
  while (i < content.length) {
    const containerStart = content.indexOf('<Container', i);
    if (containerStart === -1) {
      result += content.slice(i);
      break;
    }
    
    result += content.slice(i, containerStart);
    
    // Find end of opening tag
    const tagEnd = content.indexOf('>', containerStart);
    const openTag = content.slice(containerStart, tagEnd + 1);
    result += openTag;
    
    // Now find the matching closing </div>
    let depth = 1;
    let j = tagEnd + 1;
    let matchingClose = -1;
    
    while (j < content.length && depth > 0) {
      // Check for self-closing tags we should skip
      if (content[j] === '<') {
        if (content.slice(j, j + 2) === '</') {
          // Closing tag
          const closeEnd = content.indexOf('>', j);
          const tagName = content.slice(j + 2, closeEnd).trim();
          if (tagName === 'div') {
            depth--;
            if (depth === 0) {
              matchingClose = j;
              break;
            }
          }
          j = closeEnd + 1;
        } else {
          // Opening tag
          const nextGt = content.indexOf('>', j);
          const tagContent = content.slice(j + 1, nextGt);
          // Check if it's a div opening
          if (tagContent.startsWith('div') || tagContent.startsWith('div ')) {
            // Check if self-closing
            if (!content.slice(j, nextGt + 1).endsWith('/>')) {
              depth++;
            }
          }
          j = nextGt + 1;
        }
      } else {
        j++;
      }
    }
    
    if (matchingClose !== -1) {
      result += content.slice(tagEnd + 1, matchingClose);
      result += '</Container>';
      i = matchingClose + 6; // skip </div>
    } else {
      // Could not find matching close, just keep original
      i = tagEnd + 1;
    }
  }
  
  fs.writeFileSync(filePath, result, 'utf-8');
  console.log(`  Updated: ${fileName}`);
}

// Process all component files
const componentFiles = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx'));
componentFiles.forEach(f => processFile(path.join(componentsDir, f)));

// Process app files
function processDir(dir) {
  const items = fs.readdirSync(dir, { withFileTypes: true });
  items.forEach(item => {
    if (item.isDirectory()) {
      processDir(path.join(dir, item.name));
    } else if (item.name.endsWith('.tsx')) {
      processFile(path.join(dir, item.name));
    }
  });
}
processDir(appDir);

console.log('All done!');
