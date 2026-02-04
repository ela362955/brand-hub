import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define the mapping from element to image path
const elementImages: Record<string, string> = {
  red_eagle: '/images/archetypes/element_red_eagle.png',
  wind_voice: '/images/archetypes/element_wind_voice.png',
  mystic_deer: '/images/archetypes/element_mystic_deer.png',
  thunder_horn: '/images/archetypes/element_thunder_horn.png',
  star_fox: '/images/archetypes/element_star_fox.png'
};

// Read the soulData.ts file
const soulDataPath = path.join(__dirname, 'client/src/lib/soulData.ts');
let soulDataContent = fs.readFileSync(soulDataPath, 'utf-8');

const lines = soulDataContent.split('\n');
let currentElement = '';
let newContent = '';

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  
  // Check for element definition
  const elementMatch = line.match(/element:\s*'([^']+)'/);
  if (elementMatch) {
    currentElement = elementMatch[1];
  }
  
  // Check for icon definition
  if (line.trim().startsWith('icon:')) {
    if (currentElement && elementImages[currentElement]) {
      // Replace the icon path with the element image path
      newContent += `    icon: '${elementImages[currentElement]}',\n`;
    } else {
      newContent += line + '\n';
    }
  } else {
    newContent += line + '\n';
  }
}

// Write the updated content back to the file
fs.writeFileSync(soulDataPath, newContent);

console.log('Successfully updated role icons in soulData.ts');
