"""Procesa las fotos de la ficha de Google (assets/raw/maps) a assets/img con nombres descriptivos.
Mismo tratamiento para todas: leve contraste y calidez, recorte al formato pedido."""
from PIL import Image, ImageEnhance, ImageOps
import os, sys
R = os.path.join(os.path.dirname(__file__), '..', 'assets')
F = [  # (origen, destino, ancho, alto | None, foco_y)
 ('g045', 'fachada-vineria-el-zonda-caseros-2164', 2000, 1125, .45),
 ('g039', 'fachada-reja-caseros-2164-celular', 1000, 1500, .55),
 ('g044', 'cartel-pintado-vineria-el-zonda', 1400, 788, .5),
 ('g001', 'almacen-estantes-vinos-aceitunas', 1200, 1500, .5),
 ('g014', 'damajuanas-de-vino-mimbre', 1000, 1250, .55),
 ('g030', 'damajuanas-apiladas', 1000, 750, .5),
 ('g009', 'damajuanas-y-cajas-de-vino', 900, 1350, .6),
 ('g012', 'putruele-caja-de-madera-dos-botellas', 900, 900, .45),
 ('g028', 'fuego-negro-tinto-blanco', 900, 900, .5),
 ('g068', 'baltazar-malbec', 900, 900, .45),
 ('g021', 'cepas-de-familia', 900, 900, .5),
 ('g011', 'espumante-rime-brut-nature', 900, 900, .45),
 ('g032', 'espumantes-rime-torrontes', 900, 900, .5),
 ('g019', 'mermeladas-artesanales', 900, 900, .5),
 ('g026', 'dulce-de-alcayota-san-juan', 900, 900, .45),
 ('g025', 'dulces-regionales-estante', 900, 900, .45),
 ('g036', 'cerezas-en-almibar-meridiano', 900, 900, .45),
 ('g018', 'aceitunas-verdes-y-negras', 900, 900, .5),
 ('g034', 'aceitunas-en-frasco-grande', 900, 900, .5),
 ('g031', 'encurtidos-pickles-meridiano', 900, 900, .5),
 ('g033', 'aceite-de-oliva-sanjuanino', 900, 900, .45),
 ('g024', 'licores-y-licorosos', 900, 900, .45),
 ('g027', 'malbec-duret-damajuanita', 900, 900, .45),
 ('g071', 'promo-vino-dolce', 900, 1125, .5),
 ('g042', 'toque-timbre-y-aguarde', 700, 1050, .3),
 ('g016', 'casona-caseros-reja-cartel', 1200, 676, .5),
 ('g077', 'dia-del-vino-argentino-24-noviembre', 720, 720, .5),
 ('g095', 'logo-el-zonda-vineria', 720, 720, .5),
 ('g010', 'toia-caja-regalo-moño', 900, 900, .5),
 ('g008', 'tierra-austral-blend-de-tintas', 900, 900, .4),
 ('g094', 'promo-tintos-estante', 900, 1125, .5),
]
for src, dst, w, h, fy in F:
    im = Image.open(os.path.join(R, 'raw', 'maps', src + '.jpg')).convert('RGB')
    im = ImageOps.fit(im, (w, h), Image.LANCZOS, centering=(.5, fy))
    if not dst.startswith(('dia-', 'logo-')):
        im = ImageEnhance.Contrast(im).enhance(1.08)
        im = ImageEnhance.Color(im).enhance(1.06)
        r, g, b = im.split(); r = r.point(lambda v: min(255, int(v * 1.03))); b = b.point(lambda v: int(v * .97))
        im = Image.merge('RGB', (r, g, b))
    im.save(os.path.join(R, 'img', dst + '.jpg'), quality=80, optimize=True, progressive=True)
    if w >= 1600:
        im.resize((w // 2, h // 2), Image.LANCZOS).save(os.path.join(R, 'img', dst + '-800.jpg'), quality=78, optimize=True, progressive=True)
print('ok', len(F))
