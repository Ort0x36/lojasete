# Loja Sete Modas · landing page

Página única estática. **Não edite `index.html` direto:** ele é gerado.

- `python3 assets-src/build.py`: gera `index.html`, `favicon.svg`, `robots.txt` e `sitemap.xml` a partir de `assets-src/index.src.html`, `assets-src/pecas.js` (desenhos das peças) e `assets-src/logo_build.py` (logo vetorial).
- `python3 assets-src/logo_build.py`: redesenho do logo em vetor, com o texto em curvas. Gera os `logo-*.svg`.
- `python3 assets-src/make_og.py`: gera a imagem de prévia do link (`og-image.jpg`).

**Configuração em `assets-src/build.py`:**
- `SITE`: domínio. Trocar quando a Vercel der o endereço real e gerar de novo.
- `OG_VER`: aumentar quando a imagem de prévia mudar.
- `PREVIEW`: noindex enquanto for prévia.

**WhatsApp oficial:** fica na variável `WHATSAPP_NUMBER`, no fim de `index.src.html`. Na prévia está vazia.
