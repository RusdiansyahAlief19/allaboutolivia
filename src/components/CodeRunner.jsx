// Potongan kode kecil yang bisa dijalankan: pilih bahasa, tekan Run, Olivia yang duduk di jendela menjawab.
export const HELLO = 'Halo, saya Olivia!'
const SOURCES = {
  C: ['olivia.c', ['#include <stdio.h>', '', 'int main(void) {', `  printf("${HELLO}");`, '  return 0;', '}']],
  'C++': ['olivia.cpp', ['#include <iostream>', '', 'int main() {', `  std::cout << "${HELLO}";`, '  return 0;', '}']],
  Java: ['Olivia.java', ['class Olivia {', '  public static void main(String[] a) {', `    System.out.println("${HELLO}");`, '  }', '}']],
  Python: ['olivia.py', ['nama = "Olivia"', '', 'print(f"Halo, saya {nama}!")']],
}
export const LANGS = Object.keys(SOURCES)
export const fileOf = (lang) => SOURCES[lang][0]

const TOKEN = /("[^"]*"|#include|<\w+(?:\.h)?>|\b(?:int|void|return|class|public|static|print|printf|cout|println)\b)/
const kind = (t) => (/^["<]/.test(t) ? 'str' : t.startsWith('#') ? 'pre' : TOKEN.test(t) ? 'key' : undefined)

export default function CodeRunner({ lang, onLang, onRun }) {
  return (
    <div className="code">
      <div className="code-top">
        <div className="code-tabs" role="group" aria-label="Pilih bahasa pemrograman">
          {LANGS.map((l) => <button key={l} aria-pressed={l === lang} onClick={() => onLang(l)}>{l}</button>)}
        </div>
        <button className="code-run" onClick={onRun}>Run</button>
      </div>
      <pre key={lang}><code>{SOURCES[lang][1].map((line, i) => <span key={i} style={{ '--i': i }}>{line.split(TOKEN).map((t, k) => (t ? <i key={k} className={kind(t)}>{t}</i> : null))}{'\n'}</span>)}</code></pre>
    </div>
  )
}
