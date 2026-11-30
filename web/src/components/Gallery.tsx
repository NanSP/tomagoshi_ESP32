import { useEffect, useRef, useState } from 'react';
import { gallery } from '../data/projectData';

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) dialog.showModal();
    if (activeIndex === null && dialog.open) dialog.close();
  }, [activeIndex]);

  const close = () => {
    dialogRef.current?.close();
  };

  return (
    <section className="gallery-section section-shell" id="galeria" aria-labelledby="gallery-title">
      <div className="section-heading gallery-heading">
        <div>
          <p className="eyebrow">O projeto em imagens</p>
          <h2 id="gallery-title">Um objeto que ganha vida fora da tela.</h2>
        </div>
        <p>Do desenho da carcaça aos protótipos com olhos acesos: registros reais das etapas do Tomagoshi.</p>
      </div>

      <div className="gallery-grid">
        {gallery.map((item, index) => (
          <button
            className={`gallery-card gallery-card--${item.shape}`}
            type="button"
            key={item.src}
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setActiveIndex(index);
            }}
            aria-label={`Ampliar imagem: ${item.title}`}
          >
            <span className="gallery-card__media">
              <img src={item.src} alt={item.alt} loading="lazy" />
              <span className="gallery-card__zoom" aria-hidden="true">Ampliar</span>
            </span>
            <span className="gallery-card__copy">
              <strong>{item.title}</strong>
              <span>{item.description}</span>
            </span>
          </button>
        ))}
      </div>

      <dialog
        className="lightbox"
        ref={dialogRef}
        aria-label={activeIndex === null ? 'Imagem ampliada' : gallery[activeIndex].title}
        onClose={() => {
          setActiveIndex(null);
          requestAnimationFrame(() => triggerRef.current?.focus());
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        {activeIndex !== null && (
          <div className="lightbox__content">
            <button className="lightbox__close" type="button" onClick={close}>Fechar imagem</button>
            <figure>
              <img src={gallery[activeIndex].src} alt={gallery[activeIndex].alt} />
              <figcaption>
                <strong>{gallery[activeIndex].title}</strong>
                <span>{gallery[activeIndex].description}</span>
              </figcaption>
            </figure>
          </div>
        )}
      </dialog>
    </section>
  );
}
