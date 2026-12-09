import { useState, useCallback } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Portfolio from './components/Portfolio.jsx';
import Styles from './components/Styles.jsx';
import Process from './components/Process.jsx';
import Briefing from './components/Briefing.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  // Filtro do portfólio fica aqui porque a seção "Estilos" também o controla.
  const [filter, setFilter] = useState('TODOS');
  const showStyle = useCallback((category) => {
    setFilter(category);
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <About />
        <Portfolio filter={filter} onFilter={setFilter} />
        <Styles onSelect={showStyle} />
        <Process />
        <Briefing />
      </main>
      <Footer />
    </>
  );
}
