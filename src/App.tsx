import { useState } from 'react';
import { BookOpen, Church, Code2, ExternalLink, Github, Instagram, Linkedin, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from './ThemeContext';

const projects = [
  { name: 'AliançaApp', category: 'Gestão para igrejas', description: 'Um sistema de gestão para igrejas, criado para simplificar o cuidado com membros e finanças.', href: 'https://alianca.app', action: 'Conhecer o AliançaApp', icon: Church },
  { name: 'Cristo na Bíblia', category: 'Estudo bíblico', description: 'Um projeto para explorar como Cristo é revelado em toda a Escritura.', href: 'https://cristonabiblia.netlify.app/', action: 'Acessar projeto', icon: BookOpen },
  { name: 'Liturgia Reformada', category: 'Culto e liturgia', description: 'Um recurso para ajudar igrejas e pastores na organização de cultos reformados centrados no evangelho.', href: 'https://liturgiareformada.netlify.app/', action: 'Acessar projeto', icon: BookOpen },
];

const navigation = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#formacao', label: 'Formação' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#livros', label: 'Livros' },
  { href: '#contato', label: 'Contato' },
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDark, toggleDark } = useTheme();

  return (
    <div className="min-h-screen bg-white text-slate-800 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
        <nav aria-label="Navegação principal" className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
          <a href="#inicio" className="font-serif text-xl font-bold tracking-tight text-slate-900 dark:text-white">Weinne Santos<span className="text-emerald-700 dark:text-emerald-400">.</span></a>
          <div className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => <a key={item.href} href={item.href} className="text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700 dark:text-slate-300 dark:hover:text-emerald-400">{item.label}</a>)}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleDark} className="rounded-full p-2.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}>{isDark ? <Sun size={20} /> : <Moon size={20} />}</button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={isMenuOpen} aria-controls="menu-mobile" className="rounded-full p-2.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden">{isMenuOpen ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </nav>
        {isMenuOpen && <div id="menu-mobile" className="border-t border-slate-100 bg-white px-6 py-3 dark:border-slate-800 dark:bg-slate-950 md:hidden">{navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)} className="block py-3 text-sm font-medium text-slate-700 dark:text-slate-200">{item.label}</a>)}</div>}
      </header>

      <main>
        <section id="inicio" className="scroll-mt-24 border-b border-slate-100 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-16 sm:py-24 md:grid-cols-[1fr_auto] md:gap-16 md:py-28">
            <div className="max-w-3xl">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">Pastor presbiteriano · Desenvolvedor</p>
              <h1 className="font-serif text-5xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl">Olá, sou Weinne Santos.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300 sm:text-xl">Sirvo como pastor em Goiânia e desenvolvo ferramentas que ajudam igrejas em seu trabalho.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projetos" className="rounded-md bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-900 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400">Conheça meus projetos</a>
                <a href="#sobre" className="rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-emerald-700 dark:border-slate-700 dark:text-slate-200">Sobre mim</a>
              </div>
            </div>
            <img src="/weinne-instagram.jpg" alt="Weinne Santos" width="150" height="150" className="h-32 w-32 rounded-full object-cover shadow-lg ring-8 ring-white dark:ring-slate-800 md:h-36 md:w-36" />
          </div>
        </section>

        <section id="sobre" className="scroll-mt-24 px-6 py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_2fr] md:gap-20">
            <div><p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">Sobre mim</p><h2 className="font-serif text-4xl font-bold text-slate-900 dark:text-white">Ministério e tecnologia</h2></div>
            <div className="space-y-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              <p>Sou pastor da Igreja Presbiteriana do Jardim América, em Goiânia. Antes, pastoreei a Primeira Igreja Presbiteriana de Mairiporã. Sou casado com Aniely e pai de Manuel e Lúcia.</p>
              <p>Minha fé e meu ministério estão enraizados na tradição reformada, com atenção à centralidade de Cristo nas Escrituras, à vida da igreja e à história da redenção. Valorizo a herança da igreja ao longo dos séculos, sempre sob a autoridade da Palavra de Deus.</p>
              <p>Também sou desenvolvedor e criador do AliançaApp. Gosto de pensar em maneiras de usar a tecnologia para tornar o trabalho das igrejas mais simples.</p>
              <a href="https://ipjagyn.org.br" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-emerald-800 hover:underline dark:text-emerald-400">Conheça a Igreja Presbiteriana do Jardim América <ExternalLink size={17} /></a>
            </div>
          </div>
        </section>

        <section id="formacao" className="scroll-mt-24 border-y border-slate-100 bg-slate-50/70 px-6 py-20 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_2fr] md:gap-20">
            <div><p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">Trajetória</p><h2 className="font-serif text-4xl font-bold text-slate-900 dark:text-white">Formação e ensino</h2></div>
            <div>
              <ul className="divide-y divide-slate-200 dark:divide-slate-700">
                <li className="py-4 first:pt-0"><strong className="block text-slate-900 dark:text-white">Mestre em Divindade, cum laude</strong><span className="text-slate-600 dark:text-slate-300">Centro Presbiteriano de Pós-Graduação Andrew Jumper · 2024</span></li>
                <li className="py-4"><strong className="block text-slate-900 dark:text-white">Licenciatura em Filosofia</strong><span className="text-slate-600 dark:text-slate-300">Centro Universitário Fatecie · 2024</span></li>
                <li className="py-4"><strong className="block text-slate-900 dark:text-white">Bacharelado em Teologia</strong><span className="text-slate-600 dark:text-slate-300">Seminário Teológico Rev. José Manoel da Conceição · 2019</span></li>
                <li className="py-4"><strong className="block text-slate-900 dark:text-white">Bacharelado em Sistemas de Informação</strong><span className="text-slate-600 dark:text-slate-300">Universidade Federal de Mato Grosso · 2015</span></li>
              </ul>
              <p className="mt-5 leading-relaxed text-slate-600 dark:text-slate-300">Professor de História no Seminário Presbiteriano de Jesus.</p>
            </div>
          </div>
        </section>

        <section id="projetos" className="scroll-mt-24 px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">O que desenvolvo</p>
            <h2 className="font-serif text-4xl font-bold text-slate-900 dark:text-white">Projetos e recursos</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">Ferramentas e iniciativas voltadas à vida e ao serviço da igreja.</p>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {projects.map(({ name, category, description, href, action, icon: Icon }) => <article key={name} className="flex flex-col rounded-xl border border-slate-200 bg-white p-7 dark:border-slate-700 dark:bg-slate-900">
                <Icon className="mb-7 h-7 w-7 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">{category}</p>
                <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">{name}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
                <a href={href} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 font-semibold text-emerald-800 hover:underline dark:text-emerald-400">{action} <ExternalLink size={16} /></a>
              </article>)}
            </div>
          </div>
        </section>

        <section id="livros" className="scroll-mt-24 border-t border-slate-100 bg-slate-50/70 px-6 py-20 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">Publicações</p>
            <h2 className="font-serif text-4xl font-bold text-slate-900 dark:text-white">Livros e traduções</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">Livros autorais e edições de obras cristãs históricas, disponíveis na Amazon.</p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { title: 'A fé que recebemos', subtitle: 'Sola Scriptura, tradição e a memória da igreja', author: 'Weinne Santos · Autor', url: 'https://www.amazon.com.br/f%C3%A9-que-recebemos-Scriptura-tradi%C3%A7%C3%A3o-ebook/dp/B0H63R1Y8J/' },
                { title: 'Evangelho Distorcido', subtitle: 'Um guia bíblico e pastoral sobre seitas, heresias e discernimento cristão', author: 'Weinne Santos · Autor', url: 'https://www.amazon.com.br/Evangelho-Distorcido-pastoral-heresias-discernimento-ebook/dp/B0H5TMYK42/' },
                { title: 'O poder expulsivo de um novo afeto', subtitle: 'Como o amor por Cristo liberta o coração do amor pelo mundo', author: 'Thomas Chalmers · Tradução de Weinne Santos', url: 'https://www.amazon.com.br/poder-expulsivo-novo-afeto-Cl%C3%A1ssicos-ebook/dp/B0H6R5899N/' },
                { title: 'Por que Deus se fez homem', subtitle: 'Cur Deus Homo', author: 'Anselmo de Cantuária · Tradução de Weinne Santos', url: 'https://www.amazon.com.br/Por-que-Deus-fez-homem-ebook/dp/B0H61CRYX2/' },
                { title: 'O Diaconato', subtitle: 'Dois ensaios clássicos sobre o ofício de diácono na igreja presbiteriana', author: 'James B. Ramsay e John L. Girardeau · Tradução de Weinne Santos', url: 'https://www.amazon.com.br/Diaconato-ensaios-cl%C3%A1ssicos-di%C3%A1cono-presbiteriana-ebook/dp/B0H7FMZXRL/' }
              ].map((book) => (
                <article key={book.url} className="flex flex-col rounded-xl border border-slate-200 bg-white p-7 dark:border-slate-700 dark:bg-slate-900">
                  <BookOpen className="mb-6 h-6 w-6 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <p className="mb-3 text-sm font-medium text-emerald-800 dark:text-emerald-400">{book.author}</p>
                  <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">{book.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-slate-600 dark:text-slate-300">{book.subtitle}</p>
                  <a href={book.url} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 font-semibold text-emerald-800 hover:underline dark:text-emerald-400">Ver na Amazon <ExternalLink size={16} /></a>
                </article>
              ))}
            </div>
            <a href="https://www.amazon.com.br/stores/Weinne-Santos/author/B08CCKBKPT?ref=ap_rdr&amp;shoppingPortalEnabled=true" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 font-semibold text-emerald-800 hover:underline dark:text-emerald-400">Ver todos os livros na Amazon <ExternalLink size={16} /></a>
          </div>
        </section>

        <section id="contato" className="scroll-mt-24 bg-slate-900 px-6 py-20 text-white dark:bg-slate-900">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <div><p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-300">Contato</p><h2 className="font-serif text-4xl font-bold">Vamos conversar.</h2><p className="mt-4 max-w-xl text-lg text-slate-300">Você pode me encontrar nas redes sociais.</p></div>
            <div className="flex flex-wrap gap-3">
              <a href="https://instagram.com/weinne" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-4 py-3 text-sm font-semibold hover:border-emerald-300"><Instagram size={18} /> Instagram</a>
              <a href="https://linkedin.com/in/weinne" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-4 py-3 text-sm font-semibold hover:border-emerald-300"><Linkedin size={18} /> LinkedIn</a>
              <a href="https://github.com/weinne" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-4 py-3 text-sm font-semibold hover:border-emerald-300"><Github size={18} /> GitHub</a>
              <a href="https://x.com/revweinne" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-4 py-3 text-sm font-semibold hover:border-emerald-300"><Code2 size={18} /> X</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-slate-950 px-6 py-6 text-center text-sm text-slate-400">© {new Date().getFullYear()} Weinne Santos.</footer>
    </div>
  );
}

export default App;
