"""Gera ../og-image.png (1200x630), a prévia do link no WhatsApp. Uso: python3 make_og.py"""
import pathlib, importlib.util, json
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("L", HERE / "logo_build.py"); L = importlib.util.module_from_spec(spec); spec.loader.exec_module(L)
logo = L.horizontal("#0B0B0C")
pecas = (HERE / "pecas.js").read_text(encoding="utf-8")
HTML = """<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,600&family=Montserrat:wght@600;700&family=Oswald:wght@600&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#F5EFE6;color:#0B0B0C;font-family:Montserrat,sans-serif;position:relative}
.l{position:absolute;left:70px;top:58px;width:640px;bottom:58px;display:flex;flex-direction:column}
.logo{width:380px}
.mast{margin-top:26px;border-top:2px solid #0B0B0C;padding-top:10px;font:700 15px Montserrat;letter-spacing:.26em;color:#7A5A22}
h1{margin-top:auto;font:600 84px/0.96 Oswald;text-transform:uppercase}
h1 em{display:block;font:600 italic 74px/1.05 "Cormorant Garamond";text-transform:none;color:#7A5A22}
.chips{display:flex;gap:12px;margin-top:30px}
.chip{display:inline-flex;align-items:center;gap:10px;height:56px;padding:0 26px;border-radius:99px;font:700 20px Montserrat;letter-spacing:.04em}
.c1{border:2px solid #0B0B0C}.c2{background:#0B0B0C;color:#E0C48C}
.chip svg{width:22px;height:22px}
.arch{position:absolute;right:70px;top:48px;width:380px;height:534px;border-radius:190px 190px 22px 22px;background:#5B4636;overflow:hidden}
.arch .deco{position:absolute;inset:0}
.arch .pc{position:absolute;left:50%;bottom:-18px;width:330px;transform:translateX(-50%)}
</style></head><body>
<div class="l"><div class="logo">LOGO</div><div class="mast">EDIÇÃO FIM DE ANO · CENTRO DE MAUÁ</div>
<h1>Moda para<em>a família inteira</em></h1>
<div class="chips"><span class="chip c1">Feminino · Masculino · Infantil · Bebê</span></div>
<div class="chips" style="margin-top:12px"><span class="chip c2"><svg viewBox="0 0 24 24" fill="#E0C48C"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6c-.1.1-.3.3-.1.6.7 1.1 1.5 1.8 2.6 2.4.3.1.5.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.2.5.3.1.3.1.8-.1 1.4z"/></svg>Monte sua sacola pelo WhatsApp</span></div></div>
<div class="arch"><svg class="deco" viewBox="0 0 380 534" fill="none" stroke="#7A6250" stroke-width="1.4"><path d="M50 534V250a140 140 0 0 1 280 0v284"/><path d="M95 534V262a95 95 0 0 1 190 0v272"/><path d="M0 450h380"/></svg><div class="pc" id="pc"></div></div>
<script>PECAS_JS</script>
<script>document.getElementById("pc").innerHTML=peca("vestidoLongo",{tinta:"#E0C48C",papel:"#5B4636",fill:"#5B4636",destaque:"#F5EFE6"});</script>
</body></html>""".replace("LOGO", logo).replace("PECAS_JS", pecas)
tmp = HERE / "og-image.html"; tmp.write_text(HTML, encoding="utf-8")
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1200, "height": 630})
    pg.goto(tmp.as_uri()); pg.wait_for_load_state("networkidle"); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(500)
    pg.screenshot(path=str(HERE.parent / "og-image.png")); b.close()
print("og-image.png", (HERE.parent / "og-image.png").stat().st_size // 1024, "KB")
