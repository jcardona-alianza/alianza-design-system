/**
 * Alianza — Tailwind preset
 * Uso (tailwind.config.js de cualquier proyecto):
 *   module.exports = {
 *     presets: [require('@alianza/design-system/tailwind/preset')],
 *     content: [...],
 *   }
 * Ejemplo de clases: bg-navy  text-accent  border-border  shadow-md
 */
module.exports = {
  theme: {
    extend: {
      colors: {
        navy:        '#0D1B2A',
        'navy-dark': '#08111C',
        'navy-mid':  '#1B263B',
        accent:      '#3A86FF',
        'accent-soft': '#B5D4F4',
        'bg-soft':   '#F4F6FA',
        border:      '#E1E5EC',
        ink:         '#0D1B2A',
        muted:       '#5A6678',
        success:     '#1D9E75',
        warning:     '#F2A623',
        danger:      '#D85A30',
      },
      fontFamily: {
        sans:    ['Mulish', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
        display: ['Mulish', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm: '6px', md: '12px', lg: '20px', full: '999px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(13,27,42,0.06)',
        md: '0 4px 16px rgba(13,27,42,0.10)',
        lg: '0 12px 32px rgba(13,27,42,0.16)',
      },
    },
  },
};
