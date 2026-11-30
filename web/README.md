# Apresentação web do Tomagoshi

Página editorial em React, TypeScript e Vite para apresentar o projeto. As fotografias em `public/images/` e os vídeos em `public/videos/` são cópias dos arquivos reais de `../pics/`. Os três vídeos são reproduzidos diretamente na página.

## Executar localmente

```bash
cd web
npm install
npm run dev
```

Abra o endereço local mostrado pelo Vite. Para validar a versão de produção, execute `npm run build` e, opcionalmente, `npm run preview`.

Textos, links e legendas estão em `src/data/projectData.ts`. A galeria ampliada fica em `src/components/Gallery.tsx`, e o layout responsivo em `src/styles.css`. O botão de tema no cabeçalho alterna entre claro e escuro; a escolha é salva no navegador. Sem uma escolha salva, a página acompanha a preferência do sistema.
