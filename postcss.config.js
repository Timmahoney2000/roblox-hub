import tailwindPostcss from '@tailwindcss/postcss';
import autoprefixer from 'autoprefixer';

export default {
  plugins: [
    tailwindPostcss(),  // <-- required in Tailwind 4
    autoprefixer(),
  ],
};
