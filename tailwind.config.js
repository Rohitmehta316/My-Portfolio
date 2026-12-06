export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { bg:'rgb(var(--bg) / <alpha-value>)', card:'rgb(var(--card) / <alpha-value>)', fg:'rgb(var(--fg) / <alpha-value>)', muted:'rgb(var(--muted) / <alpha-value>)', line:'rgb(var(--line) / <alpha-value>)', brand:'rgb(var(--brand) / <alpha-value>)' },
    fontFamily: { sans:['Inter','system-ui','sans-serif'], mono:['JetBrains Mono','ui-monospace','monospace'] },
    keyframes: { float:{ '0%,100%':{transform:'translateY(0)'}, '50%':{transform:'translateY(-10px)'} }, blink:{ '50%':{opacity:0} } },
    animation: { float:'float 5s ease-in-out infinite', blink:'blink 1s step-end infinite' } } },
  plugins: [],
}
