#!/usr/bin/env python3
"""Genera una página por término del glosario en profundiza/glosario/<id>.html.

Usa profundiza/oraciones.html como plantilla (barra, pie, donación y buscador)
y profundiza/glosario-data.js como fuente. Volver a correrlo después de editar
el glosario:  python3 herramientas/generar_glosario.py
"""
import html, json, os, re, subprocess, unicodedata

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROF = os.path.join(RAIZ, 'profundiza')
DEST = os.path.join(PROF, 'glosario')
BASE = 'https://www.capillasantaana.com.ar/'

datos = json.loads(subprocess.check_output(
    ['node', '-e', "const fs=require('fs');eval(fs.readFileSync(process.argv[1],'utf8')+';process.stdout.write(JSON.stringify(glosarioTerminos))')",
     os.path.join(PROF, 'glosario-data.js')]))
furman = {}
_furman_path = os.path.join(PROF, 'glosario-furman.js')
if os.path.exists(_furman_path):
    furman = json.loads(subprocess.check_output(
        ['node', '-e', "const fs=require('fs');eval(fs.readFileSync(process.argv[1],'utf8')+';process.stdout.write(JSON.stringify(glosarioFurman))')",
         _furman_path]))
datos.sort(key=lambda t: unicodedata.normalize('NFD', t['termino'].lower()))
por_id = {t['id']: t for t in datos}

e = lambda x: html.escape(x, quote=True)

plantilla = open(os.path.join(PROF, 'oraciones.html'), encoding='utf-8').read()

# Rutas: la página vive un nivel más abajo
def bajar_nivel(s):
    s = s.replace('href="../', 'href="@@/').replace('src="../', 'src="@@/')
    s = re.sub(r'(href|src)="(?![a-z]+:|/|#|@@)([^"]+)"', r'\1="../\2"', s)
    return s.replace('@@/', '../../')

# CSS de la plantilla, sin lo propio del Rosario y con estilos del término
css_termino = '''
        /* ===================== Término del glosario ===================== */
        .gl-art { max-width: 760px; margin: 0 auto; background: var(--blanco); border: 1px solid var(--linea); border-radius: 22px; padding: clamp(24px, 5vw, 48px); box-shadow: var(--sombra); position: relative; overflow: hidden; }
        .gl-art::before { content: ''; position: absolute; inset: 0 0 auto 0; height: 4px; background: var(--acento); }
        .gl-cat { display: inline-block; font-size: 0.75rem; letter-spacing: 2px; text-transform: uppercase; color: var(--acento); font-weight: 700; margin: 0 0 8px; }
        .gl-art h1 { font-family: 'Cormorant Garamond', serif; font-size: clamp(1.8rem, 7vw, 3.2rem); color: var(--primario); margin: 0 0 6px; line-height: 1.1; overflow-wrap: break-word; hyphens: auto; }
        .gl-preg { font-size: 1rem; color: var(--suave); margin: 0 0 22px; }
        .gl-def { font-family: 'Cormorant Garamond', serif; font-size: 1.45rem; line-height: 1.65; margin: 0 0 26px; }
        .gl-acc { display: flex; flex-wrap: wrap; gap: 12px; }
        .gl-rel { max-width: 760px; margin: 40px auto 0; }
        .gl-rel h2 { font-family: 'Cormorant Garamond', serif; font-size: 1.7rem; color: var(--primario); margin: 0 0 14px; text-align: center; }
        .gl-rel ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
        .gl-rel a { display: inline-block; padding: 9px 16px; border-radius: 50px; border: 1px solid var(--linea); background: var(--blanco); color: var(--primario); text-decoration: none; font-weight: 600; font-size: 0.9rem; }
        .gl-rel a:hover { border-color: var(--acento); color: var(--acento); }
        .gl-nav { display: flex; justify-content: space-between; gap: 12px; max-width: 760px; margin: 30px auto 0; flex-wrap: wrap; }
        .gl-nav a { color: var(--primario); font-weight: 600; text-decoration: none; padding: 10px 4px; }
        .gl-nav a:hover { color: var(--acento); }
        .gl-pregunta, .gl-vida { max-width: 760px; margin: 0 auto 18px; border-radius: 16px; padding: 22px clamp(20px, 4vw, 30px); text-align: left; }
        .gl-pregunta { background: var(--blanco); border: 2px dashed var(--acento); }
        .gl-vida { background: var(--tinte); border: 1px solid var(--linea); }
        .gl-pregunta h3, .gl-vida h3 { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1.5px; color: var(--acento); margin: 0 0 10px; display: flex; align-items: center; gap: 8px; }
        .gl-pregunta p { font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 1.2rem; color: var(--primario); margin: 0; line-height: 1.6; }
        .gl-vida p { font-size: 0.96rem; line-height: 1.7; margin: 0; }
'''
i = plantilla.index('        /* ===================== Oraciones y Rosario')
j = plantilla.index('\n        footer { text-align: center;')
plantilla = plantilla[:i] + css_termino.strip('\n') + plantilla[j:]
# quitar el script propio del Rosario
i = plantilla.index('<script>\n(function () {\n    var MIS = {')
j = plantilla.index('</script>', i) + len('</script>')
plantilla = plantilla[:i] + plantilla[j:]
# quitar metadatos y datos estructurados de la plantilla (se regeneran)
plantilla = re.sub(r'\n\s*<script type="application/ld\+json" id="ld-pagina">.*?</script>', '', plantilla, flags=re.S)
plantilla = re.sub(r'\n\s*<meta (property="og:[^"]+"|name="twitter:[^"]+"|name="description")[^>]*>', '', plantilla)
plantilla = re.sub(r'\n\s*<link rel="canonical"[^>]*>', '', plantilla)
plantilla = bajar_nivel(plantilla)

def pagina(t, n):
    url = BASE + 'profundiza/glosario/' + t['id'] + '.html'
    nombre = t['termino']
    simple = re.sub(r'\s*\(.*?\)', '', nombre).strip()
    desc = t['definicion']
    corta = desc if len(desc) <= 155 else desc[:desc.rfind(' ', 0, 152)] + '…'
    cat = t.get('categoria') or 'Fe católica'
    titulo = f'¿Qué es {simple}? Significado en la fe católica | Capilla Santa Ana' if not simple.endswith('s') or ' ' in simple else f'{simple}: significado en la fe católica | Capilla Santa Ana'
    if simple in ('Dios', 'Jesús', 'Santa Ana', 'Virgen María', 'Zaqueo', 'Yahvé'):
        titulo = f'{simple}: quién es, según la fe católica | Capilla Santa Ana'
    rel = [x for x in datos if x.get('categoria') == t.get('categoria') and x['id'] != t['id']]
    # relacionados: los más cercanos alfabéticamente dentro de la categoría
    k = [x['id'] for x in datos if x.get('categoria') == t.get('categoria')].index(t['id'])
    rel = (rel[max(0, k - 4):k] + rel[k:k + 4])[:8]
    ant, sig = datos[n - 1] if n > 0 else None, datos[n + 1] if n + 1 < len(datos) else None
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "DefinedTerm", "@id": url + '#termino', "name": nombre, "description": desc, "url": url,
         "inDefinedTermSet": {"@type": "DefinedTermSet", "name": "Glosario de la Fe", "url": BASE + 'profundiza/glosario.html'}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Inicio", "item": BASE},
            {"@type": "ListItem", "position": 2, "name": "Profundizá", "item": BASE + 'profundiza'},
            {"@type": "ListItem", "position": 3, "name": "Glosario", "item": BASE + 'profundiza/glosario.html'},
            {"@type": "ListItem", "position": 4, "name": nombre, "item": url}]},
        {"@type": "WebPage", "@id": url, "url": url, "name": titulo, "description": corta, "inLanguage": "es-AR",
         "isPartOf": {"@type": "WebSite", "name": "Capilla Santa Ana", "url": BASE},
         "publisher": {"@type": "Church", "name": "Capilla Santa Ana", "url": BASE, "logo": BASE + 'icono.png'}}]}
    head = f'''
    <meta name="description" content="{e(nombre)}: {e(corta)}">
    <link rel="canonical" href="{url}">
    <meta property="og:title" content="{e(titulo)}">
    <meta property="og:description" content="{e(corta)}">
    <meta property="og:type" content="article">
    <meta property="og:url" content="{url}">
    <meta property="og:image" content="{BASE}og/glosario.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:site_name" content="Capilla Santa Ana">
    <meta property="og:locale" content="es_AR">
    <meta name="twitter:card" content="summary_large_image">
    <script type="application/ld+json">
{json.dumps(ld, ensure_ascii=False).replace('</', '<' + chr(92) + '/')}
    </script>'''
    s = re.sub(r'<title>.*?</title>', lambda m: '<title>' + e(titulo) + '</title>' + head, plantilla, count=1, flags=re.S)
    migas = ('<nav class="site-migas" aria-label="Ruta de navegación"><ol><li><a href="../../index.html">Inicio</a></li>'
             '<li><a href="../index.html">Profundizá</a></li><li><a href="../glosario.html">Glosario</a></li>'
             f'<li><span aria-current="page">{e(nombre)}</span></li></ol></nav>')
    s = re.sub(r'<nav class="site-migas".*?</nav>', lambda m: migas, s, count=1, flags=re.S)
    wa = 'https://wa.me/?text=' + __import__('urllib.parse').parse.quote(f'¿Sabías qué significa «{nombre}»? {desc}\n\n{url}')
    fp = furman.get(t['id'])
    cajas_furman = ''
    if fp and fp.get('preguntaIndagacion'):
        cajas_furman += f'''    <div class="gl-pregunta">
        <h3><i class="fas fa-circle-question" aria-hidden="true"></i> Para pensar</h3>
        <p>{e(fp['preguntaIndagacion'])}</p>
    </div>
'''
    if fp and fp.get('paraTuVida'):
        cajas_furman += f'''    <div class="gl-vida">
        <h3><i class="fas fa-heart-circle-check" aria-hidden="true"></i> Para tu vida</h3>
        <p>{e(fp['paraTuVida'])}</p>
    </div>
'''
    cuerpo = f'''<main class="sc-wrap" id="contenido" style="padding-top:40px">
    <article class="gl-art">
        <p class="gl-cat">{e(cat)}</p>
        <h1>{e(nombre)}</h1>
        <p class="gl-preg">Significado en la fe católica</p>
        <p class="gl-def">{e(desc)}</p>
        <div class="gl-acc">
            <a class="sc-btn sc-btn-wa" href="{e(wa)}" target="_blank" rel="noopener"><i class="fab fa-whatsapp" aria-hidden="true"></i> Compartir</a>
            <a class="sc-btn" href="../glosario.html#{t['id']}"><i class="fas fa-book-open" aria-hidden="true"></i> Ver todo el glosario</a>
        </div>
    </article>
''' + cajas_furman + (f'''    <section class="gl-rel" aria-labelledby="relTit">
        <h2 id="relTit">Otras palabras de {e(cat)}</h2>
        <ul>{''.join(f'<li><a href="{x["id"]}.html">{e(x["termino"])}</a></li>' for x in rel)}</ul>
    </section>
''' if rel else '') + f'''    <nav class="gl-nav" aria-label="Términos vecinos">
        {f'<a href="{ant["id"]}.html" rel="prev"><i class="fas fa-arrow-left" aria-hidden="true"></i> {e(ant["termino"])}</a>' if ant else '<span></span>'}
        {f'<a href="{sig["id"]}.html" rel="next">{e(sig["termino"])} <i class="fas fa-arrow-right" aria-hidden="true"></i></a>' if sig else '<span></span>'}
    </nav>
</main>'''
    a = s.index('<header class="sc-header">'); b = s.index('</main>') + len('</main>')
    return s[:a] + cuerpo + s[b:], url

os.makedirs(DEST, exist_ok=True)
for f in os.listdir(DEST):
    if f.endswith('.html'): os.remove(os.path.join(DEST, f))
urls = []
for n, t in enumerate(datos):
    contenido, url = pagina(t, n)
    open(os.path.join(DEST, t['id'] + '.html'), 'w', encoding='utf-8').write(contenido)
    urls.append(url)

# sitemap: reemplazar el bloque del glosario
sm_path = os.path.join(RAIZ, 'sitemap.xml')
sm = open(sm_path, encoding='utf-8').read()
sm = re.sub(r'\n  <!-- glosario:inicio -->.*?<!-- glosario:fin -->', '', sm, flags=re.S)
bloque = '\n  <!-- glosario:inicio -->\n' + ''.join(
    f'  <url>\n    <loc>{u}</loc>\n    <changefreq>yearly</changefreq>\n    <priority>0.6</priority>\n  </url>\n' for u in urls) + '  <!-- glosario:fin -->'
sm = sm.replace('\n</urlset>', bloque + '\n</urlset>')
open(sm_path, 'w', encoding='utf-8').write(sm)

# índice A-Z estático dentro de glosario.html
gl_path = os.path.join(PROF, 'glosario.html')
gl = open(gl_path, encoding='utf-8').read()
indice = ('<!-- indice-glosario:inicio --><nav class="gl-indice" aria-label="Todas las palabras del glosario"><details><summary>Ver todas las palabras (' + str(len(datos)) + ')</summary><ul>'
          + ''.join(f'<li><a href="glosario/{t["id"]}.html">{e(t["termino"])}</a></li>' for t in datos)
          + '</ul></details></nav><!-- indice-glosario:fin -->')
if '<!-- indice-glosario:inicio -->' in gl:
    gl = re.sub(r'<!-- indice-glosario:inicio -->.*?<!-- indice-glosario:fin -->', lambda m: indice, gl, flags=re.S)
else:
    gl = gl.replace('    <div class="donacion-banner">', indice + '\n\n    <div class="donacion-banner">', 1)
open(gl_path, 'w', encoding='utf-8').write(gl)
print(len(urls), 'páginas generadas')
