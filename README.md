# Portfólio — Matheus Viana

Portfólio pessoal com Vite.

```bash
npm install
npm run dev      # servidor local
npm run build    # gera a pasta dist/
```

Deploy automático: a cada push na `main`, o workflow `.github/workflows/deploy.yml` gera o build e publica na branch `gh-pages`
(Settings → Pages → Deploy from a branch → `gh-pages` / root).

Mini-projetos ficam em `public/projects/` e são copiados sem alteração.
