import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css";
const experiences = [
  { name: 'Finnet', role: 'Analista de Desenvolvimento de Sistemas JR', period: 'abr. 2026 — atual', start: 75, width: 22.22, current: true, description: 'Desenvolvimento, manutenção e evolução de aplicações corporativas. Implementação de funcionalidades backend e suporte às demandas do negócio.', stack: ['Híbrido', 'São Paulo'] },
  { name: 'Finnet', role: 'Estagiário em Desenvolvimento de Sistemas', period: 'mai. 2025 — abr. 2026', start: 44.44, width: 30.56, current: false, description: 'Apoio ao desenvolvimento e à manutenção de sistemas corporativos. Participação na implementação de melhorias e na resolução de problemas identificados nas aplicações.', stack: ['Estágio', 'Híbrido', 'São Paulo'] },
  { name: 'Enterpriserh', role: 'Estagiário em Desenvolvimento de Sistema', period: 'jan. 2024 — mai. 2025', start: 0, width: 44.44, current: false, description: 'Participação no desenvolvimento e na manutenção de sistemas voltados às necessidades reais de negócio. Apoio na implementação de funcionalidades e correção de erros em aplicações web.', stack: ['Estágio', 'Presencial', 'São Paulo'] },
];

function App() {
  const [active, setActive] = useState(0);
  const selected = experiences[active];
  const trackRef = useRef<HTMLDivElement>(null);
  const [hasMore, setHasMore] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      setHasPrevious(track.scrollLeft > 2);
      setHasMore(track.scrollWidth - track.clientWidth - track.scrollLeft > 2);
    };
    const observer = new ResizeObserver(update);
    observer.observe(track);
    Array.from(track.children).forEach(item => observer.observe(item));
    track.addEventListener("scroll", update, { passive: true });
    update();

    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, []);

  const drag = useRef<{ x: number; scroll: number } | null>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll(".section-heading, .project, .timeline, .experience-detail, .about-layout, .contact");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });

    targets.forEach(target => {
      target.classList.add("reveal");
      observer.observe(target);
    });

    const showAll = () => {
      if (!preference.matches) return;
      observer.disconnect();
      targets.forEach(target => target.classList.add("is-visible"));
    };

    preference.addEventListener("change", showAll);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", showAll);
    };
  }, []);

  return (
    <>

    <header className="header wrap">
      <a className="brand" href="#" aria-label="Felipe Moretzsohn — início">Felipe Moretz</a>
      <nav aria-label="Navegação principal"><a href="#trajetoria">Trajetória</a><a href="#projetos">Projetos</a><a href="#contato">Contato</a></nav>
    </header>
    <main id="conteudo">
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-top"><span className="eyebrow">DESENVOLVEDOR BACKEND · PHP</span><span className="location">São Paulo, Brasil</span></div>
        <h1 id="hero-title">Felipe <span>Moretzsohn</span></h1>
        <div className="hero-bottom"><p>Desenvolvedor de sistemas com foco em backend PHP<br className="desktop" /> e experiência em aplicações corporativas</p><a className="button light" href="#projetos">Ver projetos</a></div>
        <div className="tech-strip">
          <span>TECNOLOGIAS</span>
          <div className="tech-viewport"><div className="tech-track" ref={trackRef}
            role="region"
            aria-label="Tecnologias, lista com rolagem horizontal"
            tabIndex={0}
            onPointerDown={event => {
              if (event.pointerType !== "mouse" || event.button !== 0) return;
              drag.current = { x: event.clientX, scroll: event.currentTarget.scrollLeft };
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={event => {
              if (!drag.current) return;
              event.currentTarget.scrollLeft = drag.current.scroll + drag.current.x - event.clientX;
            }}
            onLostPointerCapture={() => { drag.current = null; }}
          >
            {["PHP", "MySQL", "JavaScript", "Git", "Linux", "APIs REST", "Docker", "jQuery"].map((tech, index) => (
              <span key={tech} className="tech-item">{index > 0 && <i aria-hidden="true" className="tech-separator"><span className="desktop">✳︎</span><span className="mobile-separator">·</span></i>}{tech}</span>
            ))}
          </div>
          <button
            type="button"
            className="tech-next tech-previous"
            hidden={!hasPrevious}
            aria-label="Ver tecnologias anteriores"
            onClick={() => {
              const track = trackRef.current;
              if (!track) return;
              const step = track.clientWidth * 0.65;
              if (track.scrollLeft <= step + 2) track.focus({ preventScroll: true });
              track.scrollBy({
                left: -step,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
              });
            }}
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            className="tech-next"
            hidden={!hasMore}
            aria-label="Ver mais tecnologias"
            onClick={() => {
              const track = trackRef.current;
              if (!track) return;
              const step = track.clientWidth * 0.65;
              if (track.scrollWidth - track.clientWidth - track.scrollLeft <= step + 2) {
                track.focus({ preventScroll: true });
              }
              track.scrollBy({
                left: step,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
              });
            }}
          >
            <span aria-hidden="true">›</span>
          </button>
          </div>
        </div>
      </section>
      <section className="about section wrap"><div className="about-layout"><div><h2>Sobre mim</h2><div className="education"><span className="eyebrow">FORMAÇÃO</span><h3>Engenharia de Software <span className="muted">· 2023–2026</span></h3><span className="muted">Técnico em Mecatrônica · 2022–2023</span></div></div><div><p>Sou desenvolvedor de sistemas com experiência no desenvolvimento e na manutenção de aplicações corporativas. Minha trajetória em tecnologia começou durante a graduação em Engenharia de Software e evoluiu do estágio à atuação como desenvolvedor de sistemas júnior.</p><p className="muted">Trabalho principalmente com backend, utilizando PHP, MySQL, JavaScript, Git e Linux. Tenho interesse especial em arquitetura de sistemas e na construção de aplicações escaláveis e bem estruturadas.</p><p className="muted">Também desenvolvo projetos próprios e aprofundo meus conhecimentos em APIs REST, Docker, testes automatizados e boas práticas de engenharia de software, além de infraestrutura e segurança.</p><div className="tags"><span>APIs REST</span><span>Docker</span><span>Arquitetura de software</span><span>Testes automatizados</span></div></div></div></section>
      <section id="trajetoria" className="journey section">
        <div className="wrap"><div className="section-heading"><h2>Experiência profissional</h2></div>
        <div className="timeline"><div className="timeline-axis"><span>EXPERIÊNCIA</span><div><span>2024</span><span>2025</span><span>2026</span><span>2027</span></div></div>
          {experiences.map((item, index) => <button type="button" key={item.period} className={index === active ? "timeline-row active" : "timeline-row"} onClick={() => setActive(index)} aria-pressed={index === active}><span className="timeline-name"><strong>{item.name}</strong><small>{item.role}</small></span><span className="timeline-track"><span className="timeline-bar" style={{ "--start": item.start + "%", "--width": item.width + "%" } as CSSProperties}><span>{item.current ? item.period.replace('atual', 'EM ANDAMENTO') : item.period}</span><i></i></span></span></button>)}
        </div>
        <div className="experience-detail" aria-live="polite"><div key={active} className={active === 0 ? undefined : "detail-copy"}><span className="eyebrow" id="detail-period">{selected.period}</span><h3 id="detail-title">{selected.name}</h3></div><div key={selected.period} className="detail-copy"><p id="detail-description">{selected.description}</p><div className="tags" id="detail-stack">{selected.stack.map(tech => <span key={tech}>{tech}</span>)}</div></div></div>
        </div>
      </section>
      <section id="projetos" className="projects wrap section">
        <div className="section-heading"><h2>Projetos</h2></div>
        <div className="project-grid">
          <article className="project notes-project">
            <div className="project-meta"><h3>Notes</h3></div>
            <p>Aplicação web de anotações pessoais com conta privada, editor de texto rico, busca por título e organização por favoritos e cores.</p>
            <p>Interface responsiva em português e inglês, com temas claro e escuro. O frontend em React consome endpoints JSON do CodeIgniter, com MySQL na hospedagem.</p>
            <div className="tags">
              {["PHP", "CodeIgniter", "MySQL", "React", "TypeScript", "Quill"].map(tech => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            <a className="notes-link" href="https://moretznotes.gt.tc/" target="_blank" rel="noopener noreferrer">
              Abrir Notes
            </a>
          </article>
          <article className="project upcoming-projects project-visual"><h3>Mais projetos em breve</h3></article>
        </div>
      </section>

      <section id="contato" className="contact wrap"><h2>Contato</h2><div className="contact-links"><a className="button light" href="mailto:felipe.moretzsohn@gmail.com">Enviar e-mail</a><a className="contact-link" href="https://www.linkedin.com/in/felipe-andrade-moretzsohn-aa6129251/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a className="contact-link" href="https://github.com/FelipeAnMo" target="_blank" rel="noopener noreferrer">GitHub</a></div><a className="contact-email" href="mailto:felipe.moretzsohn@gmail.com">felipe.moretzsohn@gmail.com</a></section>
    </main>
    <footer className="footer wrap"><a className="brand" href="#" aria-label="Felipe Moretzsohn — início">Felipe Moretz</a><span className="footer-name">Felipe Moretzsohn</span><a href="#conteudo">Voltar ao início</a></footer>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<App />);













