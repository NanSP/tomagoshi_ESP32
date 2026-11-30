import { project } from '../data/projectData';
import { ThemeToggle } from './ThemeToggle';

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner section-shell">
        <a className="brand" href="#inicio" aria-label="Tomagoshi ESP32 — voltar ao início">
          <span className="brand__mark" aria-hidden="true"><i /><i /></span>
          <span>tomagoshi<span className="brand__suffix">.esp32</span></span>
        </a>
        <nav className="site-nav" aria-label="Navegação principal">
          <a href="#projeto">Projeto</a>
          <a href="#galeria">Galeria</a>
          <a href="#bastidores">Bastidores</a>
          <a className="site-nav__code" href={project.repository} target="_blank" rel="noopener noreferrer">
            Código<span className="visually-hidden"> no GitHub, abre em nova aba</span>
          </a>
        </nav>
        <div className="site-header__actions">
          <ThemeToggle />
          <a className="header-link" href={project.repository} target="_blank" rel="noopener noreferrer">
            Ver código<span className="visually-hidden"> no GitHub, abre em nova aba</span>
          </a>
        </div>
      </div>
    </header>
  );
}
