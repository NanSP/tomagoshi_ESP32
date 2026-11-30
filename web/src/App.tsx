import { Gallery } from './components/Gallery';
import { SiteHeader } from './components/SiteHeader';
import { games, hardware, highlights, project, videos } from './data/projectData';
import './styles.css';

function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <SiteHeader />

      <main id="conteudo">
        <section className="hero section-shell" id="inicio" aria-labelledby="hero-title">
          <div className="hero__copy">
            <p className="eyebrow"><span className="eyebrow__rule" /> Projeto de Extensão · ESP32</p>
            <h1 id="hero-title">Um pequeno robô. <em>Muitas formas de cuidar.</em></h1>
            <p className="hero__lead">
              O Tomagoshi transforma uma tela, dois botões e firmware em um companheiro de mesa com expressões, necessidades e jogos.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#projeto">Conhecer o projeto</a>
              <a className="button button--text" href="#demonstracoes">Ver demonstrações</a>
            </div>
            <div className="hero__facts" aria-label="Resumo do projeto">
              <span><strong>03</strong> jogos</span>
              <span><strong>02</strong> botões</span>
              <span><strong>01</strong> robô de mesa</span>
            </div>
          </div>
          <figure className="hero__visual">
            <div className="hero__image-wrap">
              <img src={project.heroImage} alt={project.heroAlt} fetchPriority="high" />
            </div>
            <figcaption>Protótipos recentes do Tomagoshi</figcaption>
          </figure>
        </section>

        <section className="intro-section" id="projeto" aria-labelledby="intro-title">
          <div className="section-shell intro-layout">
            <div className="intro-layout__headline">
              <p className="eyebrow">O projeto</p>
              <h2 id="intro-title">Tecnologia com <em>expressão própria.</em></h2>
            </div>
            <div className="intro-layout__body">
              <p>
                Inspirado nos bichinhos virtuais, o Tomagoshi dá presença física a uma interação simples: observar o estado do mascote, responder às suas necessidades e descobrir suas reações.
              </p>
              <p>
                A versão atual reúne olhos animados, barras de energia, felicidade e saciedade, relógio ajustável e um menu com ações de cuidado e brincadeira.
              </p>
            </div>
          </div>
          <div className="section-shell highlight-grid">
            {highlights.map((item) => (
              <article className="highlight" key={item.title}>
                <span className="highlight__line" aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="games-section section-shell" aria-labelledby="games-title">
          <div className="games-section__intro">
            <p className="eyebrow">Para brincar</p>
            <h2 id="games-title">Três jogos.<br /><em>Dois botões.</em></h2>
            <p>O mesmo par de controles muda de papel a cada partida. Cada jogo mantém seu próprio recorde.</p>
          </div>
          <div className="game-list">
            {games.map((game) => (
              <div className="game-list__item" key={game.name}>
                <h3>{game.name}</h3>
                <p>{game.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <Gallery />

        <section className="tech-section" id="bastidores" aria-labelledby="tech-title">
          <div className="section-shell tech-layout">
            <div className="tech-layout__content">
              <p className="eyebrow eyebrow--light">Por dentro</p>
              <h2 id="tech-title">Uma interface pequena. <em>Um sistema completo.</em></h2>
              <p className="tech-layout__lead">
                O firmware v3 é escrito para ESP32 no ambiente Arduino. A tela ST7735 funciona em paisagem; botões e buzzer concentram toda a interação.
              </p>
              <dl className="spec-list">
                {hardware.map((spec) => (
                  <div key={spec.label}>
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
              <a className="button button--outline" href={project.firmware} target="_blank" rel="noopener noreferrer">
                Explorar o firmware<span className="visually-hidden"> no GitHub, abre em nova aba</span>
              </a>
            </div>
            <figure className="tech-layout__figure">
              <div className="tech-layout__image">
                <img
                  src="/images/tomagoshi_circuit_map_display.jpg"
                  alt="Diagrama de conexões entre placa ESP32 e display TFT SPI de 1,8 polegada"
                  loading="lazy"
                />
              </div>
              <figcaption>Mapa de ligação do display presente no repositório.</figcaption>
            </figure>
          </div>
        </section>

        <section className="media-section section-shell" id="demonstracoes" aria-labelledby="media-title">
          <div className="section-heading media-heading">
            <div>
              <p className="eyebrow">Em movimento</p>
              <h2 id="media-title">Veja o projeto funcionando.</h2>
            </div>
            <p>Três registros das funcionalidades do protótipo, reproduzidos diretamente nesta página.</p>
          </div>
          <div className="video-grid">
            {videos.map((video, index) => (
              <article className="video-card" key={video.src}>
                <div className="video-card__frame">
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={video.poster}
                    aria-labelledby={`video-title-${index}`}
                  >
                    <source src={video.src} type="video/mp4" />
                    Seu navegador não suporta a reprodução deste vídeo.
                  </video>
                </div>
                <div className="video-card__details">
                  <h3 className="video-card__title" id={`video-title-${index}`}>{video.title}</h3>
                  <p className="video-card__meta">Reproduza nesta página</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell site-footer__inner">
          <div>
            <p className="site-footer__brand">tomagoshi<span>.esp32</span></p>
            <p>Um projeto de extensão sobre interação, código e forma física.</p>
          </div>
          <div className="site-footer__links" aria-label="Links do projeto">
            <a href={project.repository} target="_blank" rel="noopener noreferrer">Repositório</a>
            <a href={project.firmware} target="_blank" rel="noopener noreferrer">Firmware v3</a>
            <a href="#inicio">Voltar ao início</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
