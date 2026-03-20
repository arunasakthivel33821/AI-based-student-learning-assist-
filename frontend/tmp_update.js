const fs = require('fs');
const path = require('path');

const cssPath = path.join('c:', 'Users', 'aruna', 'smart ai based learning assist', 'frontend', 'src', 'styles.css');
let css = fs.readFileSync(cssPath, 'utf8');

// Replace Variables
const variablesRegex = /:root\s*\{[\s\S]*?\}/;
const newVariables = `:root {
  /* Primary - Soft Pink */
  --color-primary: #ff9a9e;
  --color-primary-hover: #ff858b;
  --color-primary-light: #fff0f3;
  --color-primary-dark: #e57373;
  
  /* Secondary - Soft Peach */
  --color-secondary: #fecfba;
  --color-secondary-hover: #fca085;
  --color-secondary-light: #fff5ee;
  
  /* Accent - Warm Rose */
  --color-accent: #f48fb1;
  --color-accent-light: #fce4ec;
  
  /* Warm Neutrals */
  --color-warning: #ffb74d;
  --color-warning-light: #fff3e0;
  
  /* Danger */
  --color-danger: #ef5350;
  --color-danger-hover: #e53935;
  --color-danger-light: #ffebee;
  
  /* Backgrounds - Soft & Clean */
  --bg-body: #fff9fa;
  --bg-card: #ffffff;
  --bg-sidebar: #ffffff;
  --bg-sidebar-hover: #fff0f3;
  --bg-input: #ffffff;
  --bg-hover: #fff5f7;
  --bg-striped: #fffafb;
  
  /* Text */
  --text-primary: #5c4d53;
  --text-secondary: #8c7b81;
  --text-muted: #baaab0;
  --text-light: #ffffff;
  
  /* Borders */
  --border-color: #fce4ec;
  --border-light: #fff0f5;
  --border-focus: #ff9a9e;
  
  /* Shadows - Soft & Layered depth */
  --shadow-sm: 0 4px 12px rgba(255, 154, 158, 0.08);
  --shadow-md: 0 8px 20px rgba(255, 154, 158, 0.12);
  --shadow-lg: 0 16px 32px rgba(255, 154, 158, 0.15);
  --shadow-xl: 0 24px 48px rgba(255, 154, 158, 0.2);
  --shadow-primary: 0 12px 28px rgba(255, 154, 158, 0.35);
  --shadow-card: 0 8px 24px rgba(254, 207, 186, 0.15);
  --shadow-card-hover: 0 16px 36px rgba(255, 154, 158, 0.25);
  
  /* Spacing */
  --spacing-xs: 6px;
  --spacing-sm: 10px;
  --spacing-md: 20px;
  --spacing-lg: 30px;
  --spacing-xl: 40px;
  --spacing-2xl: 60px;
  
  /* Border Radius - Very Rounded & Modern */
  --radius-sm: 12px;
  --radius-md: 20px;
  --radius-lg: 28px;
  --radius-xl: 36px;
  --radius-full: 9999px;
  
  /* Typography */
  --font-family: 'Quicksand', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-size-xs: 12px;
  --font-size-sm: 14px;
  --font-size-base: 16px;
  --font-size-md: 18px;
  --font-size-lg: 22px;
  --font-size-xl: 26px;
  --font-size-2xl: 32px;
  
  /* Transitions */
  --transition-fast: 0.2s ease;
  --transition-base: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow: 0.4s ease;
  --transition-bounce: 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}`;

css = css.replace(variablesRegex, newVariables);

// Replace Sidebar Styles
css = css.replace(/\.sidebar {\s*background: linear-gradient[\s\S]*?padding:/, \`.sidebar {
  background: var(--bg-sidebar);
  color: var(--text-primary);
  padding:\`);
css = css.replace(/box-shadow: 4px 0 20px rgba\(0, 0, 0, 0\.15\);/, 'box-shadow: 4px 0 24px rgba(255, 154, 158, 0.1);\n  border-right: 1.5px solid var(--border-light);');
css = css.replace(/color: #94a3b8;([\s\S]*?sidebar a {\s*color: #94a3b8;)/g, 'color: var(--text-secondary);'); // fallback
css = css.replace(/\.sidebar a {\s*color: #94a3b8;/, '.sidebar a {\n  color: var(--text-secondary);');
css = css.replace(/\.sidebar h2 {\s*color: var\(--text-light\);/, '.sidebar h2 {\n  color: var(--text-primary);');
css = css.replace(/rgba\(99, 102, 241, 0\.2\)/g, 'rgba(255, 154, 158, 0.2)');
css = css.replace/background: rgba\(255, 255, 255, 0\.05\);/g, 'background: var(--bg-sidebar-hover);');
css = css.replace(/\.sidebar a:hover {\s*color: var\(--text-light\);/, '.sidebar a:hover {\n  color: var(--color-primary);');
css = css.replace(/var\(--color-primary\), #818cf8\)/g, 'var(--color-primary), #ffb7b2)');

// Button gradients
css = css.replace(/#818cf8/g, '#ffb7b2');
css = css.replace(/rgba\(99, 102, 241, 0\.3\)/g, 'rgba(255, 154, 158, 0.4)');
css = css.replace(/rgba\(99, 102, 241, 0\.4\)/g, 'rgba(255, 154, 158, 0.5)');
css = css.replace(/rgba\(99, 102, 241, 0\.15\)/g, 'rgba(255, 154, 158, 0.25)'); // inputs focus

// Auth backgrounds
css = css.replace(/linear-gradient\(135deg\), #f5f7fa 0%, #eef2ff 50%, #faf5ff 100%\)/, 'linear-gradient(135deg, #fff0f3 0%, #fff5ee 50%, #fce4ec 100%)');
css = css.replace(/rgba\(99, 102, 241, 0\.08\)/, 'rgba(255, 154, 158, 0.15)');
css = css.replace(/rgba\(244, 114, 182, 0\.06\)/, 'rgba(254, 207, 186, 0.15)');

// Tables, Result Boxes, Success Messages
css = css.replace(/#e0e7ff/g, '#ffe4e6');
css = css.replace(/#c7d2fe/g, '#ffccd5');
css = css.replace(/#d1fae5/, '#fff0f3');
css = css.replace(/#a7f3d0/, '#ffccd5');
css = css.replace(/#047857/g, '#e57373');

// Paper card specific
css = css.replace(/#34d399/, '#ffcba4');
css = css.replace(/linear-gradient\(135deg, #f8fafc 0%, #f1f5f9 100%\)/, 'linear-gradient(135deg, #fff5f7 0%, #fff0f3 100%)');

fs.writeFileSync(cssPath, css);
console.log("CSS Updated Successfully");
