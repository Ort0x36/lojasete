/* Loja Sete Modas - biblioteca de desenhos técnicos ("flats") das peças.
   Script simples para o navegador (sem módulos). Uso:
     peca('vestidoLongo')                                 -> string <svg>
     peca('polo', {tinta:'#B8924A', papel:'#0B0B0C'})     -> versão dourado sobre preto
   opts: {tinta, papel, destaque, fill}. Padrões: #0B0B0C, #F5EFE6, #B8924A, fill = papel.
   Desenho em viewBox 0 0 200 260: contorno 1.6, detalhes 0.9 (pespontos tracejados),
   sem gradiente, filtro, sombra ou transparência (seguro para PDF).
   Formas simétricas são descritas só na metade direita (x >= 100) e espelhadas em x = 100. */

var PECAS = (function () {
  /* ---------- geometria ----------
     Um traçado é uma lista: [x,y] inicial e depois segmentos
     [x,y] = reta, [cx,cy,x,y] = curva quadrática, [c1x,c1y,c2x,c2y,x,y] = curva cúbica. */
  function n(v) { return Math.round(v * 100) / 100; }
  function seg(s) { return (s.length === 2 ? 'L' : s.length === 4 ? 'Q' : 'C') + s.map(n).join(' '); }
  function abre(p) { var d = 'M' + p[0].map(n).join(' '); for (var i = 1; i < p.length; i++) d += seg(p[i]); return d; }
  function espelha(p) { return p.map(function (s) { return s.map(function (v, i) { return i % 2 ? v : 200 - v; }); }); }
  function inverte(p) {
    var fim = p.map(function (s) { return s.slice(-2); }), o = [fim[fim.length - 1]];
    for (var k = p.length - 1; k >= 1; k--) {
      var s = p[k], e = fim[k - 1];
      o.push(s.length === 2 ? e : s.length === 4 ? [s[0], s[1]].concat(e) : [s[2], s[3], s[0], s[1]].concat(e));
    }
    return o;
  }
  /* contorno fechado simétrico a partir da metade direita */
  function sim(p) {
    var m = inverte(espelha(p)), d = abre(p), f = p[p.length - 1].slice(-2);
    if (n(f[0]) !== n(m[0][0]) || n(f[1]) !== n(m[0][1])) d += 'L' + m[0].map(n).join(' ');
    for (var i = 1; i < m.length; i++) d += seg(m[i]);
    return d + 'Z';
  }
  /* o mesmo traçado nos dois lados (aberto, ou fechado com fecha = true) */
  function par(p, fecha) { var z = fecha ? 'Z' : ''; return abre(p) + z + abre(espelha(p)) + z; }
  function linhas(xs, y0, y1) {
    return xs.map(function (x) { return 'M' + n(x) + ' ' + n(y0) + 'L' + n(x) + ' ' + n(y1); }).join('');
  }
  function linhasPar(xs, y0, y1) { return linhas(xs.concat(xs.map(function (x) { return 200 - x; })), y0, y1); }

  /* ---------- elementos ---------- */
  function corpo(c, d) { return '<path d="' + d + '" fill="' + c.f + '"/>'; }
  function det(d) { return '<path d="' + d + '" stroke-width="0.9"/>'; }
  function pesp(d) { return '<path d="' + d + '" stroke-width="0.9" stroke-dasharray="2 1.7"/>'; }
  function acento(c, d) { return '<path d="' + d + '" fill="' + c.d + '" stroke-width="1.2"/>'; }
  function botao(c, x, y, r) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + (r || 2.1) + '" fill="' + c.d + '" stroke-width="0.9"/>'; }
  function botaoPar(c, x, y, r) { return botao(c, x, y, r) + botao(c, 200 - x, y, r); }
  function no(c, y) { return '<rect x="96.5" y="' + n(y - 3.5) + '" width="7" height="7" rx="2" fill="' + c.d + '" stroke-width="1.2"/>'; }
  /* laço: duas alças e duas pontas, centrado em (100, y) */
  function laco(c, y) {
    var alca = [[103, y - 1], [110, y - 8, 119, y - 6, 118, y + 1], [117, y + 7, 109, y + 7, 103, y + 3]];
    var ponta = [[102, y + 2], [106, y + 12, 109, y + 21], [104, y + 22.5], [102, y + 13, 100, y + 4]];
    return acento(c, par(ponta, true)) + acento(c, par(alca, true)) + no(c, y + 1);
  }

  return {
    /* ===================== FEMININO ===================== */
    vestidoLongo: {
      nome: 'Vestido longo',
      desenho: function (c) {
        var manga = [[129, 25], [140, 28, 149, 38, 155, 52], [151, 57, 146, 54], [141, 58, 136, 54], [131, 57, 126, 52]];
        var corpoP = [[100, 37], [109, 37, 115, 30, 116, 19], [131, 25], [127, 35, 126, 46, 127, 54],
          [127, 66, 122, 77, 121, 85], [122, 93], [134, 140, 156, 196, 168, 237],
          [161, 242, 154, 239], [147, 245, 139, 242], [128, 247, 119, 245], [109, 248, 100, 246]];
        var cinto = [[100, 85], [121, 85], [122, 93], [100, 93]];
        return corpo(c, par(manga, true)) +
          det(par([[134, 31], [137, 42, 138, 54]])) +
          corpo(c, sim(corpoP)) +
          det(par([[116, 19], [109, 25, 100, 25]])) +
          det(par([[105, 94], [109, 170, 119, 245]]) + par([[112, 94], [124, 160, 139, 242]]) + par([[119, 95], [136, 165, 154, 239]])) +
          acento(c, sim(cinto)) +
          '<rect x="95" y="83" width="10" height="12" rx="1.5" fill="' + c.f + '" stroke-width="1.2"/>' +
          det('M100 89L104.5 89');
      }
    },

    vestidoMidi: {
      nome: 'Vestido midi',
      desenho: function (c) {
        var manga = [[131, 25], [143, 31, 154, 56, 162, 83], [147, 89], [141, 74, 134, 62, 128, 55]];
        var corpoP = [[100, 36], [109, 36, 114, 30, 115, 21], [133, 26], [129, 36, 128, 47, 129, 55],
          [129, 68, 124, 82, 123, 92], [123, 98], [130, 116, 136, 132, 142, 148], [147, 149.5], [153, 180, 159, 208, 165, 232],
          [142, 238, 120, 239, 100, 239]];
        var faixa = [[100, 92], [123, 92], [123, 98], [100, 98]];
        return corpo(c, par(manga, true)) +
          pesp(par([[160.6, 78.5], [146, 84]])) +
          corpo(c, sim(corpoP)) +
          det(par([[115, 21], [108, 27, 100, 27]])) +
          det(par([[142, 148.3], [121, 151.2, 100, 151.2]])) +
          det(par([[112, 106], [116, 126, 119, 149]])) +
          det(linhasPar([104, 110, 116], 99, 105)) +
          det(linhasPar([105, 113, 121, 129, 137], 153, 159.5)) +
          det(par([[109, 161], [112, 200, 116, 238.5]]) + par([[123, 161], [130, 200, 136, 237]]) + par([[138, 160], [147, 200, 152, 234.5]])) +
          pesp(par([[163.8, 228], [141, 233.5, 120, 234.5, 100, 234.5]])) +
          acento(c, sim(faixa));
      }
    },

    saiaMidi: {
      nome: 'Saia midi',
      desenho: function (c) {
        var saia = [[100, 50], [142, 48], [150, 92, 164, 170, 174, 218],
          [166, 223, 159, 220], [151, 226, 142, 223], [131, 229, 121, 226], [110, 230, 100, 228]];
        var cos = [[100, 36], [121, 36, 142, 34], [142, 49], [121, 51, 100, 51]];
        return corpo(c, sim(saia)) +
          det(par([[110, 60], [115, 150, 121, 226]]) + par([[124, 58], [134, 150, 142, 223]]) + par([[137, 64], [150, 150, 159, 220]])) +
          det(linhasPar([104, 110, 116, 122, 128, 134, 140], 51, 57)) +
          acento(c, sim(cos)) +
          pesp(par([[100, 39.5], [121, 39.5, 139, 37.6]]) + par([[100, 47.5], [121, 47.5, 139, 45.6]]));
      }
    },

    blusa: {
      nome: 'Blusa',
      desenho: function (c) {
        var manga = [[140, 57.5], [154, 63, 162, 98, 167, 131], [147.5, 139], [145, 122, 142.5, 108, 139, 94]];
        var punho = [[167, 131], [169.5, 141], [150, 148.5], [147.5, 139]];
        var corpoP = [[100, 61], [108, 61, 113, 57, 114, 50], [142, 57], [138, 68, 137, 82, 139, 94],
          [141, 130, 144, 170, 146, 199], [130, 204, 115, 205, 100, 205]];
        return corpo(c, par(manga, true)) + corpo(c, par(punho, true)) +
          corpo(c, sim(corpoP)) +
          det(par([[114, 50], [107, 55, 100, 55]])) +
          det(par([[139.6, 112], [125, 109]])) +
          pesp(par([[145.7, 194.5], [130, 199.5, 115, 200.5, 100, 200.5]])) +
          laco(c, 63);
      }
    },

    conjunto: {
      nome: 'Conjunto',
      desenho: function (c) {
        var manga = [[133, 23], [144, 30, 153, 40, 160, 52], [147, 60], [142, 54, 138, 50, 133, 48]];
        var top = [[100, 27], [108, 27, 113, 23, 114, 16], [134, 22], [131, 34, 132, 42, 134, 50], [136, 82], [120, 84, 100, 84]];
        var calca = [[100, 92], [132, 92], [132, 103], [139, 118, 141, 132, 142, 142], [152, 244], [108, 244], [104, 200, 102, 170, 100, 150]];
        var cos = [[100, 92], [132, 92], [132, 103], [100, 103]];
        var ponta = [[102, 99], [107, 112, 110, 124], [105, 125.5], [102, 114, 100, 101]];
        return corpo(c, par(manga, true)) + corpo(c, sim(top)) +
          det(par([[114, 16], [107, 21, 100, 21]])) +
          pesp(par([[135.7, 78.5], [120, 80.5, 100, 80.5]])) + pesp(par([[157.3, 53.6], [146, 57]])) +
          corpo(c, sim(calca)) + corpo(c, sim(cos)) +
          pesp(par([[100, 95.5], [131, 95.5]]) + par([[100, 99.5], [131, 99.5]])) +
          det('M100 103L100 150') +
          det(par([[129, 103], [137, 126]])) +
          det(par([[117, 104], [124, 175, 130, 244]])) +
          pesp(par([[151.6, 240], [108.5, 240]])) +
          acento(c, par(ponta, true)) + no(c, 97.5);
      }
    },

    /* ===================== MASCULINO ===================== */
    camisaSocial: {
      nome: 'Camisa social',
      dy: 12,
      desenho: function (c) {
        var manga = [[148, 44], [160, 50, 168, 74, 170, 100], [178, 176], [158, 178], [155, 140, 151, 110, 147, 92]];
        var punho = [[178, 176], [180, 194], [160, 196], [158, 178]];
        var corpoP = [[100, 46], [108, 46, 113, 41, 115, 35], [149, 44], [145, 58, 144, 76, 147, 92],
          [148, 186], [148, 200, 124, 205, 100, 207]];
        var pe = [[100, 29], [110, 29, 116, 32, 117, 36], [110, 34, 100, 34]];
        var gola = [[101, 47], [107, 42, 112, 35, 117, 33], [127, 40], [122, 50, 116, 58, 112, 63], [106, 56, 101, 48]];
        return corpo(c, par(manga, true)) + corpo(c, par(punho, true)) +
          det(par([[166, 177], [164.5, 160]])) +
          corpo(c, sim(corpoP)) + corpo(c, sim(pe)) +
          det('M94 48L94 206.6M106 48L106 206.6') + pesp('M96.4 50L96.4 205M103.6 50L103.6 205') +
          det('M116 80L138 80L138 102L127 107L116 102Z') + pesp('M116 83.5L138 83.5') +
          pesp(par([[147.7, 182], [147, 196, 124, 201, 100, 203]])) +
          corpo(c, par(gola, true)) +
          pesp(par([[104.5, 47.5], [108, 54, 111, 59]])) +
          botao(c, 100, 70) + botao(c, 100, 98) + botao(c, 100, 126) + botao(c, 100, 154) + botao(c, 100, 182) +
          botaoPar(c, 170, 186, 1.6);
      }
    },

    polo: {
      nome: 'Camisa polo',
      dy: 6,
      desenho: function (c) {
        var manga = [[146, 57], [155, 64, 165, 82, 173, 102], [154, 111], [152, 104, 149, 99, 145, 96]];
        var punho = [[173, 102], [176, 110], [157, 119], [154, 111]];
        var corpoP = [[100, 58], [108, 58, 112, 54, 114, 48], [147, 57], [143, 68, 142, 84, 145, 96],
          [148, 204], [100, 204]];
        var pe = [[100, 43], [109, 43, 114, 45, 115, 49], [109, 48, 100, 48]];
        var gola = [[105, 58], [108, 54, 113, 49, 116, 47], [126, 52], [121, 61, 116, 69, 111, 74], [107, 67, 105, 59]];
        return corpo(c, par(manga, true)) + corpo(c, par(punho, true)) +
          pesp(par([[171.4, 99], [152.6, 107.5]])) +
          corpo(c, sim(corpoP)) + corpo(c, sim(pe)) +
          det('M94 58L94 104L106 104L106 58') + pesp('M96.4 76L96.4 101.6L103.6 101.6L103.6 76') +
          det(par([[147.8, 194], [144, 194]])) +
          pesp(par([[147.8, 199.5], [100, 199.5]])) +
          corpo(c, par(gola, true)) +
          botao(c, 100, 82) + botao(c, 100, 95);
      }
    },

    calca: {
      nome: 'Calça chino',
      desenho: function (c) {
        var calca = [[100, 16], [142, 16], [142, 29], [146, 50, 148, 72, 147, 96], [138, 244], [106, 244], [104, 180, 102, 134, 100, 110]];
        var cos = [[100, 16], [142, 16], [142, 29], [100, 29]];
        var passante = [[115, 13], [120, 13], [120, 32], [115, 32]];
        return corpo(c, sim(calca)) + corpo(c, sim(cos)) +
          pesp(par([[100, 19], [142, 19]]) + par([[100, 26], [142, 26]])) +
          det(par([[128, 29], [145.4, 62]])) +
          pesp('M109 29L109 64Q109 72 100 76') + det('M100 29L100 110') +
          det(par([[123, 30], [122, 244]])) +
          pesp(par([[138.3, 240], [106.2, 240]])) +
          '<path d="' + par(passante, true) + '" fill="' + c.f + '" stroke-width="0.9"/>' +
          botao(c, 104, 22.5, 2.4);
      }
    },

    /* ===================== INFANTIL ===================== */
    vestidoInfantil: {
      nome: 'Vestido infantil',
      dy: -4,
      desenho: function (c) {
        var manga = [[132, 49], [150, 40, 168, 58, 160, 80], [154, 85], [146, 84, 139, 82, 134, 78]];
        var punho = [[160, 80], [163, 86], [156, 92], [154, 85]];
        var corpoP = [[100, 56], [108, 56, 112, 52, 113, 46], [133, 51], [131, 60, 131, 70, 134, 78],
          [131, 106], [132, 112], [150, 140, 164, 178, 170, 212], [148, 220, 122, 222, 100, 222]];
        var gola = [[100, 56], [101, 63, 110, 66, 119, 63], [127, 59, 126, 51, 113.5, 47], [110, 52, 106, 56, 100, 56]];
        var faixa = [[100, 106], [131, 106], [132, 112], [100, 112]];
        return corpo(c, par(manga, true)) + corpo(c, par(punho, true)) +
          det(par([[138, 46], [139, 50]]) + par([[144, 46], [144.5, 50.5]]) + par([[150, 48], [149, 52]])) +
          corpo(c, sim(corpoP)) +
          det(par([[113, 46], [107, 50, 100, 50]])) +
          det(linhasPar([106, 112, 118, 124], 113, 120)) +
          det(par([[112, 121], [118, 170, 124, 221]]) + par([[126, 120], [140, 170, 148, 218]])) +
          pesp(par([[168.8, 207], [147, 215, 122, 217, 100, 217]])) +
          corpo(c, sim(gola)) +
          acento(c, sim(faixa)) + laco(c, 108);
      }
    },

    conjuntoInfantil: {
      nome: 'Conjunto infantil',
      dy: 10,
      desenho: function (c) {
        var manga = [[137, 33], [148, 40, 156, 52, 162, 64], [148, 74], [145, 69, 142, 65, 138, 62]];
        var cam = [[100, 38], [108, 38, 112, 33, 113, 27], [138, 33], [134, 44, 134, 54, 138, 62], [140, 118], [100, 118]];
        var short = [[100, 132], [136, 132], [136, 144], [142, 160, 145, 176, 147, 190], [150, 212], [106, 214], [104, 200, 102, 192, 100, 186]];
        var cos = [[100, 132], [136, 132], [136, 144], [100, 144]];
        var cordao = [[101.5, 144], [103, 154, 105, 161]];
        return corpo(c, par(manga, true)) + corpo(c, sim(cam)) +
          det(par([[100, 42.5], [109, 42.5, 115, 36.5, 116.5, 27.8]])) +
          det(par([[113, 27], [107, 31, 100, 31]])) +
          pesp(par([[139.8, 114], [100, 114]])) + pesp(par([[160.1, 61.3], [146.5, 71]])) +
          corpo(c, sim(short)) + corpo(c, sim(cos)) +
          pesp(par([[100, 135.5], [135, 135.5]]) + par([[100, 140.5], [135, 140.5]])) +
          det('M100 144L100 186') +
          det(par([[126, 144], [143, 166]])) +
          det(par([[149.2, 206], [105.7, 208]])) + pesp(par([[149.6, 209.5], [105.9, 211.5]])) +
          '<path d="' + par(cordao) + '" stroke-width="1.2"/>' +
          botaoPar(c, 105, 162.5, 2);
      }
    },

    body: {
      nome: 'Body de bebê',
      dy: -5,
      desenho: function (c) {
        var corpoP = [[100, 70], [108, 70, 113, 64, 114, 57], [138, 64], [148, 69, 156, 80, 161, 92], [149, 101],
          [145, 97, 142, 94, 139, 92], [143, 120, 144, 150, 141, 166], [135, 186, 124, 196, 114, 199],
          [114, 210], [114, 213, 111, 214, 100, 214]];
        return corpo(c, sim(corpoP)) +
          det(par([[114, 57], [107, 62, 100, 62]])) +
          pesp(par([[100, 66], [107, 66, 111, 61.5, 112, 57.5]])) +
          det(par([[117.5, 58], [118, 64, 124, 69]])) +
          det(par([[139, 92], [139.5, 80, 140, 66]])) +
          pesp(par([[158.5, 89.5], [148, 97.4]])) +
          pesp(par([[137.5, 167], [132, 184, 122, 192.5, 114, 195.5]])) +
          det('M86 199L114 199') +
          botao(c, 92, 206.5, 2) + botao(c, 100, 206.5, 2) + botao(c, 108, 206.5, 2);
      }
    },

    macacao: {
      nome: 'Macacão de bebê',
      desenho: function (c) {
        var alca = [[112, 70], [118, 46, 123, 32, 127, 21], [132, 17, 138, 22], [134, 34, 128, 52, 122, 70]];
        var corpoP = [[100, 66], [124, 66], [124, 100], [138, 106], [145, 128, 148, 152, 147, 174], [145, 216],
          [107, 217], [104, 196, 102, 188, 100, 182]];
        var barra = [[146, 214], [146, 232], [107, 234], [106, 216]];
        return corpo(c, par(alca, true)) +
          pesp(par([[115.4, 67], [121, 46, 125.5, 33, 128.8, 22.5]]) + par([[119, 67], [124.5, 46, 129.5, 33, 134, 21.5]])) +
          corpo(c, sim(corpoP)) +
          det('M76 100L124 100') +
          pesp('M79 69L121 69' + par([[121, 69], [121, 97]])) +
          det('M88 76L112 76L112 89Q112 93 108 93L92 93Q88 93 88 89Z') + pesp('M88 79.5L112 79.5') +
          det(par([[127, 100], [131, 116, 140, 123]])) +
          det('M100 100L100 182') +
          corpo(c, par(barra, true)) + pesp(par([[145.9, 218.5], [106.3, 219.5]])) +
          botaoPar(c, 117, 72, 2.4);
      }
    }
  };
})();

function peca(chave, opts) {
  opts = opts || {};
  var item = PECAS[chave];
  if (!item) return '';
  var c = {
    t: opts.tinta || '#0B0B0C',
    p: opts.papel || '#F5EFE6',
    d: opts.destaque || '#B8924A'
  };
  c.f = opts.fill || c.p;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260" role="img" aria-label="' + item.nome + '">' +
    '<g fill="none" stroke="' + c.t + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"' +
    (item.dy ? ' transform="translate(0 ' + item.dy + ')"' : '') + '>' +
    item.desenho(c) + '</g></svg>';
}
