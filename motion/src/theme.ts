import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import '@fontsource/inter/900.css';
import '@fontsource/playfair-display/700-italic.css';

// Brand defaults (match the site: #050505 + acid lime). Every template takes
// `accent` / `ink` props so a client's brand colors can be swapped in per job.
export const theme = {
  bg: '#050505',
  ink: '#FFFFFF',
  accent: '#CCFF00',
  muted: '#8A8A8A',
  danger: '#FF3B5C',
  success: '#CCFF00',
  sans: 'Inter, system-ui, sans-serif',
  serif: '"Playfair Display", Georgia, serif',
};

export type BrandProps = {
  accent?: string;
  ink?: string;
};
