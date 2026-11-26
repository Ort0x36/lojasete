"""Gera ../index.html a partir de index.src.html, pecas.js e do logo vetorial. Uso: python3 build.py"""
import json, pathlib, importlib.util
HERE = pathlib.Path(__file__).resolve().parent
SITE_DIR = HERE.parent
SITE = "https://lojasetemodas.vercel.app/"   # trocar quando a Vercel der o domínio real
OG_VER = 1
PREVIEW = True

spec = importlib.util.spec_from_file_location("logo_build", HERE / "logo_build.py")
L = importlib.util.module_from_spec(spec); spec.loader.exec_module(L)

def svg_inline(s, cls="", label=None):
    s = s.replace('xmlns="http://www.w3.org/2000/svg" ', "")
    attrs = (f' class="{cls}"' if cls else "") + (f' role="img" aria-label="{label}"' if label else ' aria-hidden="true"')
    return s.replace("<svg", "<svg" + attrs, 1)

IC = {
 "IC_WA": '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6c-.1.1-.3.3-.1.6.7 1.1 1.5 1.8 2.6 2.4.3.1.5.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.2.5.3.1.3.1.8-.1 1.4z"/></svg>',
 "IC_BAG": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
 "IC_CK": '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>',
 "IC_IG": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
 "IC_PIN": '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
}
estrela = '<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="#B8924A"/></svg>'
meia = '<svg viewBox="0 0 24 24"><defs><clipPath id="h"><rect width="17" height="24"/></clipPath></defs><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="#D8CAB5"/><path clip-path="url(#h)" d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="#B8924A"/></svg>'

jsonld = {"@context": "https://schema.org", "@type": "ClothingStore", "name": "Loja Sete Modas",
  "url": SITE, "image": SITE + "og-image.png", "telephone": "+55 11 97433-3777",
  "address": {"@type": "PostalAddress", "streetAddress": "Rua Dr. João Carlos de Azevedo, 71A", "addressLocality": "Mauá",
              "addressRegion": "SP", "postalCode": "09341-260", "addressCountry": "BR"},
  "sameAs": ["https://www.instagram.com/lojasetemodas_/"],
  "aggregateRating": {"@type": "AggregateRating", "ratingValue": "4.7", "reviewCount": "45"}}

t = (HERE / "index.src.html").read_text(encoding="utf-8")
rep = {
 "{{SITE}}": SITE, "{{OG_VER}}": str(OG_VER),
 "{{ROBOTS}}": '<meta name="robots" content="noindex">' if PREVIEW else "",
 "{{JSONLD}}": json.dumps(jsonld, ensure_ascii=False),
 "{{LOGO_H_PRETO}}": svg_inline(L.horizontal("#0B0B0C"), "logo", "Loja Sete Modas"),
 "{{LOGO_SELO}}": svg_inline(L.selo(), "", "Loja Sete Modas"),
 "{{SIMB}}": json.dumps(L.simbolo(152, 104, 1.0, "currentColor")),
 "{{STARS}}": estrela * 4 + meia,
 "{{PECAS_JS}}": (HERE / "pecas.js").read_text(encoding="utf-8"),
 **{"{{%s}}" % k: v for k, v in IC.items()},
}
for k, v in rep.items():
    t = t.replace(k, v)
assert "{{" not in t, t[t.index("{{"):t.index("{{") + 40]
(SITE_DIR / "index.html").write_text(t, encoding="utf-8")

# favicon: o 7 na pincelada, dourado sobre preto
fav = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0B0B0C"/>'
       '<g transform="translate(32 32) scale(.62) translate(-152 -104)">' + L.simbolo(152, 104, 1.0, "#E0C48C") + '</g></svg>')
(SITE_DIR / "favicon.svg").write_text(fav, encoding="utf-8")
(SITE_DIR / "robots.txt").write_text(("User-agent: *\nDisallow: /\n" if PREVIEW else "User-agent: *\nAllow: /\n") + f"Sitemap: {SITE}sitemap.xml\n", encoding="utf-8")
(SITE_DIR / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{SITE}</loc></url></urlset>\n', encoding="utf-8")
print("index.html", (SITE_DIR / "index.html").stat().st_size // 1024, "KB")
