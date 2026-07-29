/**
 * Alianza — Tailwind preset (v2, alineado al Manual de Marca 2023 + web)
 * Uso:
 *   module.exports = {
 *     presets: [require('./alianza-design-system/tailwind/preset')],
 *     content: [...],
 *   }
 * Ejemplos: bg-azul  text-negro  bg-naranja (CTA)  border-gris  shadow-md
 */
module.exports = {
  theme: {
    extend: {
      colors: {
        // Marca
        azul:          '#0033B4',
        'azul-deep':   '#002A92',
        'azul-soft':   '#E6EBF8',
        violeta:       '#6719DF',
        'violeta-deep':'#560FC0',
        'violeta-soft':'#EEE7FB',
        naranja:       '#E55F1C',
        'naranja-deep':'#C44E13',
        'naranja-soft':'#FBEAE0',
        negro:         '#000000',
        // Neutrales
        blanco:        '#FFFFFF',
        'casi-blanco': '#FAFAFB',
        humo:          '#F4F5F7',
        gris:          '#DBDBDB',
        'gris-linea':  '#ECECEE',
        'gris-texto':  '#6B7280',
        'gris-tenue':  '#9AA1AC',
        tinta:         '#1A1A1F',
        // Feedback
        exito:         '#128A5E',
        error:         '#C0392B',
      },
      fontFamily: {
        sans:    ['Mulish', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
        display: ['Mulish', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        extralight: '200', light: '300', normal: '400', medium: '500',
        semibold: '600', bold: '700', extrabold: '800', black: '900',
      },
      fontSize: {
        '2xs': '0.6875rem', xs: '0.75rem', sm: '0.875rem', base: '1rem',
        md: '1.125rem', lg: '1.375rem', xl: '1.75rem',
        '2xl': '2.25rem', '3xl': '3rem', '4xl': '4rem', '5xl': '5.5rem',
      },
      borderRadius: {
        xs: '4px', sm: '8px', md: '12px', lg: '18px', xl: '28px', pill: '999px',
      },
      boxShadow: {
        xs: '0 1px 2px rgba(0,18,64,0.05)',
        sm: '0 2px 8px rgba(0,18,64,0.06)',
        md: '0 8px 24px rgba(0,18,64,0.08)',
        lg: '0 18px 48px rgba(0,18,64,0.10)',
        xl: '0 30px 80px rgba(0,18,64,0.14)',
      },
      maxWidth: { container: '1200px', wide: '1440px', measure: '68ch' },
    },
  },
};
