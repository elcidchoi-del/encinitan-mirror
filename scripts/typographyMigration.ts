/**
 * Typography Migration Script
 * 
 * This script automates the process of updating TSX files to use the new Typography components
 * and theme colors instead of hardcoded values.
 * 
 * Usage:
 * 1. npm install --save-dev glob fs-extra typescript @types/fs-extra @types/glob ts-node
 * 2. npx ts-node scripts/typographyMigration.ts [optional: specific file path]
 * 
 * If no file path is provided, the script will create a list of files that need updates
 * but won't make any changes automatically to avoid unintended modifications.
 */

const fs = require('fs-extra');
const glob = require('glob');
const path = require('path');

// Configuration
const SRC_DIR = 'src';
const BACKUP_DIR = 'backups/pre-typography-migration';
const DRY_RUN = process.argv.length <= 2; // If no specific file provided, just do a dry run

// Color replacements based on the style guide
const COLOR_REPLACEMENTS = [
  { pattern: /\[#31322[bB]\]/g, replacement: 'dark' },
  { pattern: /\[#302926\]/g, replacement: 'dark' },
  { pattern: /\[#678[eE]9[eE]\]/g, replacement: 'blue' },
  { pattern: /\[#5F8A9F\]/g, replacement: 'blue' },
  { pattern: /\[#963[dD]33\]/g, replacement: 'red' },
  { pattern: /\[#9E3D30\]/g, replacement: 'red' },
  { pattern: /\[#[fF]6[fF]3[eE][fF]\]/g, replacement: 'light-tan' },
  { pattern: /\[#[fF]0[eE][cC][eE]0\]/g, replacement: 'light-tan' },
  { pattern: /\[#[eE]6[dD][fF][dD]9\]/g, replacement: 'light-tan' }, // Similar tan variants
];

// Typography component mappings
const TYPOGRAPHY_REPLACEMENTS = [
  // Heading 1 pattern
  {
    pattern: /<h1[^>]*className="[^"]*"[^>]*>([\s\S]*?)<\/h1>/g,
    replacement: (match, content) => {
      const classMatch = match.match(/className="([^"]*)"/);
      const classes = classMatch ? classMatch[1] : '';
      return `<Heading1 className="${cleanClasses(classes)}">\n  ${content}\n</Heading1>`;
    }
  },
  // Heading 2 pattern
  {
    pattern: /<h2[^>]*className="[^"]*"[^>]*>([\s\S]*?)<\/h2>/g,
    replacement: (match, content) => {
      const classMatch = match.match(/className="([^"]*)"/);
      const classes = classMatch ? classMatch[1] : '';
      return `<Heading2 className="${cleanClasses(classes)}">\n  ${content}\n</Heading2>`;
    }
  },
  // Heading 3 pattern
  {
    pattern: /<h3[^>]*className="[^"]*"[^>]*>([\s\S]*?)<\/h3>/g,
    replacement: (match, content) => {
      const classMatch = match.match(/className="([^"]*)"/);
      const classes = classMatch ? classMatch[1] : '';
      return `<Heading3 className="${cleanClasses(classes)}">\n  ${content}\n</Heading3>`;
    }
  },
  // Large paragraph pattern (look for text-lg or larger)
  {
    pattern: /<p[^>]*className="[^"]*text-(lg|xl|2xl)[^"]*"[^>]*>([\s\S]*?)<\/p>/g,
    replacement: (match, size, content) => {
      const classMatch = match.match(/className="([^"]*)"/);
      const classes = classMatch ? classMatch[1] : '';
      return `<BodyLarge className="${cleanClasses(classes, ['text-lg', 'text-xl', 'text-2xl'])}">\n  ${content}\n</BodyLarge>`;
    }
  },
  // Regular paragraph pattern
  {
    pattern: /<p[^>]*className="[^"]*"[^>]*>([\s\S]*?)<\/p>/g,
    replacement: (match, content) => {
      const classMatch = match.match(/className="([^"]*)"/);
      const classes = classMatch ? classMatch[1] : '';
      return `<Body className="${cleanClasses(classes)}">\n  ${content}\n</Body>`;
    }
  },
  // Button replacements
  {
    pattern: /<a[^>]*href="([^"]*)"[^>]*className="[^"]*bg-\[#[a-fA-F0-9]+\][^"]*"[^>]*>([\s\S]*?)<\/a>/g,
    replacement: (match, href, content) => {
      return `<Button variant="primary" href="${href}">\n  ${content}\n</Button>`;
    }
  },
  {
    pattern: /<a[^>]*href="([^"]*)"[^>]*className="[^"]*border border-\[#[a-fA-F0-9]+\][^"]*"[^>]*>([\s\S]*?)<\/a>/g,
    replacement: (match, href, content) => {
      return `<Button variant="secondary" href="${href}">\n  ${content}\n</Button>`;
    }
  }
];

/**
 * Clean class names by removing typography-related classes that will be handled by the Typography components
 */
function cleanClasses(classNames, additionalClassesToRemove = []) {
  const classesToRemove = [
    // Typography-related classes to remove
    'text-2xl', 'text-3xl', 'text-4xl', 'text-5xl', 'text-6xl',
    'font-maison-extended', 'font-maison-neue',
    'tracking-wide', 'tracking-wider', 'tracking-widest',
    'uppercase', 'font-bold', 'font-semibold', 'font-medium',
    'leading-relaxed', 'leading-tight', 'leading-snug',
    ...additionalClassesToRemove
  ];

  // Keep spacing, alignment and other utility classes
  return classNames
    .split(' ')
    .filter(cls => !classesToRemove.some(remove => cls.includes(remove)))
    .join(' ');
}

/**
 * Add import for Typography components if not already present
 */
function addTypographyImport(fileContent, filePath) {
  if (!fileContent.includes('import { Heading1') && !fileContent.includes('from \'../components/ui/Typography\'')) {
    // Determine relative path to Typography component
    const relativePath = path.relative(path.dirname(filePath), path.join(SRC_DIR, 'components/ui')).replace(/\\/g, '/');
    const importPath = relativePath.startsWith('.') ? relativePath : `./${relativePath}`;
    
    // Add import after existing imports
    const importStatement = `import { Heading1, Heading2, Heading3, Body, BodyLarge } from '${importPath}/Typography';\n`;
    
    // Find a good place to insert the import
    const lastImportIndex = fileContent.lastIndexOf('import ');
    if (lastImportIndex !== -1) {
      const endOfImportsIndex = fileContent.indexOf('\n', fileContent.indexOf(';', lastImportIndex));
      if (endOfImportsIndex !== -1) {
        return fileContent.slice(0, endOfImportsIndex + 1) + importStatement + fileContent.slice(endOfImportsIndex + 1);
      }
    }
    
    // Fallback: add to beginning of file
    return importStatement + fileContent;
  }
  return fileContent;
}

/**
 * Process a single file by applying all replacements
 */
function processFile(filePath, dryRun) {
  console.log(`Processing: ${filePath}`);
  
  try {
    // Read file content
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Create backup before modifying
    if (!dryRun) {
      const backupPath = path.join(BACKUP_DIR, filePath);
      fs.ensureDirSync(path.dirname(backupPath));
      fs.writeFileSync(backupPath, content);
    }
    
    // Apply color replacements
    COLOR_REPLACEMENTS.forEach(({ pattern, replacement }) => {
      content = content.replace(pattern, replacement);
    });
    
    // Apply typography component replacements
    TYPOGRAPHY_REPLACEMENTS.forEach(({ pattern, replacement }) => {
      content = content.replace(pattern, replacement);
    });
    
    // Add Typography import if needed
    content = addTypographyImport(content, filePath);
    
    // Write changes back to file if not a dry run
    if (!dryRun) {
      fs.writeFileSync(filePath, content);
      console.log(`✅ Updated: ${filePath}`);
    } else {
      console.log(`🔍 Would update: ${filePath} (dry run)`);
    }
  } catch (error) {
    console.error(`❌ Error processing ${filePath}:`, error);
  }
}

/**
 * Main function to run the migration
 */
function main() {
  // Create backup directory
  if (!DRY_RUN) {
    fs.ensureDirSync(BACKUP_DIR);
  }
  
  // Process specific file if provided, otherwise scan all files
  if (process.argv.length > 2) {
    const specificFile = process.argv[2];
    if (fs.existsSync(specificFile)) {
      processFile(specificFile, false);
    } else {
      console.error(`File not found: ${specificFile}`);
    }
  } else {
    // Find all TSX files in the src directory
    const files = glob.sync(`${SRC_DIR}/**/*.tsx`);
    
    console.log(`Found ${files.length} TSX files to process.`);
    console.log('Dry run mode. To process a specific file, run:');
    console.log('npx ts-node scripts/typographyMigration.ts path/to/file.tsx');
    
    // List files that would be updated
    files.forEach(file => {
      processFile(file, true);
    });
  }
}

// Run the migration
main(); 