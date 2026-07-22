/** @type {import('tailwindcss').Config} */
// Config for compiling the standalone preview artifact. Scans the generated
// artifact HTML (whose inlined script holds every runtime class as a string
// literal) so modal/dynamic classes are included alongside the SSR markup.
import base from './tailwind.config.js'

export default {
  ...base,
  content: ['./src/**/*.{tsx,ts}', './preview/whatahotel-homes.html'],
}
