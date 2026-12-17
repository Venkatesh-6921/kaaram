/* Kaaram v2 · the six jar puppets: data + SVG builder. No dependencies. */
(function () {
  'use strict';

  var JARS = [
    {
      id: 'avakaya', te: 'ఆవకాయ', en: 'Avakaya', role: 'The King',
      ing: 'raw mango, mustard, chilli', note: 'The first jar on every Andhra table.',
      heat: 3, p250: 300, p500: 520,
      card: { bg: '#ffb703', fg: '#2a170c', soft: 'rgba(42,23,12,.78)', line: 'rgba(42,23,12,.22)', art: '#fff3cc' },
      jar: { content: '#f39a1e', pattern: 'mango', lid: '#c9282d', hat: 'turban', arms: 'king', brows: 'king', mouth: 'moustache' }
    },
    {
      id: 'gongura', te: 'గోంగూర', en: 'Gongura', role: 'The Jester',
      ing: 'sorrel leaf, garlic, chilli', note: 'Sour enough to make you laugh, garlicky enough to keep friends.',
      heat: 2, p250: 280, p500: 480,
      card: { bg: '#17683a', fg: '#fff8e8', soft: 'rgba(255,248,232,.84)', line: 'rgba(255,248,232,.28)', art: '#d9f0dd' },
      jar: { content: '#2f8a4e', pattern: 'leaf', lid: '#c9282d', hat: 'jester', arms: 'both-up', brows: 'happy', mouth: 'grin' }
    },
    {
      id: 'usirikaya', te: 'ఉసిరికాయ', en: 'Usirikaya', role: 'The Elder',
      ing: 'gooseberry, curry leaf, fenugreek', note: 'The one grandmother kept on the top shelf for good health.',
      heat: 1, p250: 260, p500: 460,
      card: { bg: '#ff8f6b', fg: '#2a170c', soft: 'rgba(42,23,12,.78)', line: 'rgba(42,23,12,.22)', art: '#ffe8d8' },
      jar: { content: '#b3c44f', pattern: 'berry', lid: '#0b6e72', hat: 'bun', arms: 'stick', brows: 'elder', mouth: 'gentle' }
    },
    {
      id: 'kakarakaya', te: 'కాకరకాయ', en: 'Kakarakaya', role: 'The Tough Guy',
      ing: 'bitter gourd, tamarind, garlic', note: 'Bitter first, then wonderful. The jar that grows on you.',
      heat: 2, p250: 270, p500: 470,
      card: { bg: '#5b2d86', fg: '#fff8e8', soft: 'rgba(255,248,232,.84)', line: 'rgba(255,248,232,.28)', art: '#eadcf8' },
      jar: { content: '#7e9c2f', pattern: 'ring', lid: '#3a1d5c', hat: 'headband', arms: 'flex', brows: 'tough', mouth: 'smirk' }
    },
    {
      id: 'pandumirchi', te: 'పండుమిర్చి', en: 'Pandu Mirchi', role: 'The Firebrand',
      ing: 'red chilli, tamarind, mustard', note: 'For the ones who reach for the chilli first.',
      heat: 3, p250: 290, p500: 500,
      card: { bg: '#cc2925', fg: '#fff8e8', soft: 'rgba(255,248,232,.88)', line: 'rgba(255,248,232,.3)', art: '#ffdac8' },
      jar: { content: '#d92d27', pattern: 'chilli', lid: '#ffb703', hat: 'flames', arms: 'both-up', brows: 'fiery', mouth: 'teeth' }
    },
    {
      id: 'nimma', te: 'నిమ్మకాయ', en: 'Nimma', role: 'The Sunny One',
      ing: 'lemon, ginger, green chilli', note: 'A bright, sharp spoonful for sleepy afternoons.',
      heat: 1, p250: 250, p500: 440,
      card: { bg: '#0b6e72', fg: '#fff8e8', soft: 'rgba(255,248,232,.84)', line: 'rgba(255,248,232,.28)', art: '#c9ece8' },
      jar: { content: '#ffd13b', pattern: 'lemon', lid: '#0b6e72', hat: 'sunhat', arms: 'wave', brows: 'sunny', mouth: 'smile', eyes: 'arcs' }
    }
  ];

  var JAR_PATH = 'M95 104 L95 112 Q95 122 84 130 Q58 148 58 182 L64 292 Q66 314 90 314 L170 314 Q194 314 196 292 L202 182 Q202 148 176 130 Q165 122 165 112 L165 104 Z';

  function patternShapes(kind) {
    var out = '';
    if (kind === 'mango') {
      out += '<g fill="#d97b0a"><rect x="66" y="140" width="17" height="14" rx="3" transform="rotate(-16 74 147)"/><rect x="112" y="128" width="18" height="14" rx="3" transform="rotate(8 121 135)"/><rect x="164" y="138" width="17" height="14" rx="3" transform="rotate(14 172 145)"/><rect x="64" y="196" width="16" height="13" rx="3" transform="rotate(20 72 202)"/><rect x="182" y="200" width="16" height="13" rx="3" transform="rotate(-18 190 206)"/><rect x="110" y="292" width="17" height="14" rx="3" transform="rotate(10 118 299)"/></g>';
      out += '<g fill="#ffc04d"><rect x="88" y="134" width="15" height="12" rx="3" transform="rotate(14 95 140)"/><rect x="140" y="132" width="15" height="12" rx="3" transform="rotate(-12 147 138)"/><rect x="180" y="166" width="15" height="12" rx="3" transform="rotate(24 187 172)"/><rect x="64" y="168" width="15" height="12" rx="3" transform="rotate(-22 71 174)"/><rect x="146" y="292" width="15" height="12" rx="3" transform="rotate(-8 153 298)"/></g>';
    } else if (kind === 'leaf') {
      out += '<g fill="#1c6b3b"><ellipse cx="76" cy="148" rx="13" ry="6" transform="rotate(-34 76 148)"/><ellipse cx="112" cy="134" rx="13" ry="6" transform="rotate(18 112 134)"/><ellipse cx="158" cy="134" rx="13" ry="6" transform="rotate(-16 158 134)"/><ellipse cx="186" cy="152" rx="13" ry="6" transform="rotate(32 186 152)"/><ellipse cx="70" cy="186" rx="12" ry="5.5" transform="rotate(26 70 186)"/><ellipse cx="190" cy="192" rx="12" ry="5.5" transform="rotate(-28 190 192)"/><ellipse cx="104" cy="298" rx="12" ry="5.5" transform="rotate(-12 104 298)"/><ellipse cx="160" cy="296" rx="12" ry="5.5" transform="rotate(20 160 296)"/></g>';
      out += '<path d="M176 214 Q190 210 197 222 Q184 226 176 214 Z" fill="#c9282d" stroke="#7a1512" stroke-width="2.5"/><path d="M62 206 Q74 202 82 212 Q70 218 62 206 Z" fill="#c9282d" stroke="#7a1512" stroke-width="2.5"/>';
    } else if (kind === 'berry') {
      out += '<g fill="#e6d47c" stroke="#7d8a2e" stroke-width="2.5"><circle cx="72" cy="146" r="9"/><circle cx="104" cy="132" r="8"/><circle cx="156" cy="132" r="8"/><circle cx="188" cy="148" r="9"/><circle cx="68" cy="196" r="8"/><circle cx="190" cy="200" r="8"/><circle cx="102" cy="298" r="8"/><circle cx="160" cy="296" r="8"/></g>';
      out += '<g fill="#94a83a"><circle cx="90" cy="142" r="6"/><circle cx="172" cy="140" r="7"/><circle cx="74" cy="172" r="6"/><circle cx="184" cy="176" r="6"/><circle cx="132" cy="298" r="6"/></g>';
    } else if (kind === 'ring') {
      out += '<g fill="none" stroke="#54701f" stroke-width="5"><circle cx="74" cy="148" r="8"/><circle cx="106" cy="132" r="7"/><circle cx="156" cy="132" r="7"/><circle cx="186" cy="148" r="8"/><circle cx="68" cy="192" r="7"/><circle cx="190" cy="196" r="7"/><circle cx="106" cy="298" r="7"/><circle cx="158" cy="296" r="7"/></g>';
      out += '<g fill="#b7cc62"><circle cx="92" cy="140" r="4"/><circle cx="170" cy="140" r="4"/><circle cx="76" cy="172" r="4"/><circle cx="186" cy="174" r="4"/><circle cx="132" cy="298" r="4"/></g>';
    } else if (kind === 'chilli') {
      out += '<g stroke="#7a1512" stroke-width="2.5" stroke-linejoin="round"><path d="M62 142 Q82 132 100 146 Q80 158 62 142 Z" fill="#ffb703"/><path d="M164 138 Q182 128 198 144 Q180 154 164 138 Z" fill="#ffb703"/><path d="M62 196 Q82 186 98 200 Q78 212 62 196 Z" fill="#8f1a16"/><path d="M164 194 Q184 186 200 200 Q180 212 164 194 Z" fill="#8f1a16"/><path d="M102 296 Q120 288 138 300 Q118 308 102 296 Z" fill="#ffb703"/><path d="M142 300 Q160 290 176 300 Q158 310 142 300 Z" fill="#8f1a16"/></g>';
    } else {
      out += '<g stroke="#c78a00" stroke-width="2.5" stroke-linejoin="round"><path d="M62 142 Q82 130 100 146 Z" fill="#ffe066"/><path d="M162 138 Q182 128 198 144 Z" fill="#ffe066"/><path d="M62 198 Q80 186 98 200 Z" fill="#ffe066"/><path d="M164 194 Q184 184 200 200 Z" fill="#ffe066"/><path d="M100 298 Q118 286 136 298 Z" fill="#ffe066"/><path d="M144 298 Q162 288 178 298 Z" fill="#ffe066"/></g>';
    }
    return out;
  }

  function armsFor(pose) {
    var arms = {
      king: [{ d: 'M62 224 Q30 232 34 258', h: [34, 262] }, { d: 'M198 224 Q230 214 238 186', h: [240, 180], prop: 'mango' }],
      'both-up': [{ d: 'M62 224 Q30 212 24 184', h: [23, 178] }, { d: 'M198 224 Q230 212 236 184', h: [237, 178] }],
      stick: [{ d: 'M62 224 Q38 230 32 250', h: [32, 255], prop: 'stick' }, { d: 'M198 224 Q220 228 224 248', h: [225, 252] }],
      flex: [{ d: 'M62 224 Q30 234 36 258', h: [38, 262] }, { d: 'M198 224 Q232 220 236 194', h: [236, 190], fist: true }],
      wave: [{ d: 'M62 224 Q32 208 26 180', h: [25, 174] }, { d: 'M198 224 Q230 234 222 258', h: [219, 262] }]
    }[pose] || [];
    var s = '';
    arms.forEach(function (a) {
      if (a.prop === 'stick') {
        s += '<path d="M34 230 L30 334" stroke="var(--ink)" stroke-width="11" stroke-linecap="round"/><path d="M34 230 L30 334" stroke="var(--wood)" stroke-width="5" stroke-linecap="round"/><circle cx="34" cy="226" r="10" fill="var(--marigold)" stroke="var(--ink)" stroke-width="5"/>';
      }
      s += '<path d="' + a.d + '" stroke="var(--ink)" stroke-width="17" stroke-linecap="round" fill="none"/><path d="' + a.d + '" stroke="var(--skin)" stroke-width="9.5" stroke-linecap="round" fill="none"/>';
    });
    arms.forEach(function (a) {
      if (a.prop === 'stick') {
        s += '<circle cx="' + a.h[0] + '" cy="' + a.h[1] + '" r="11.5" fill="var(--skin)" stroke="var(--ink)" stroke-width="5.5"/>';
      } else if (a.prop === 'mango') {
        var mx = a.h[0] + 5, my = a.h[1] - 24;
        s += '<circle cx="' + a.h[0] + '" cy="' + a.h[1] + '" r="11.5" fill="var(--skin)" stroke="var(--ink)" stroke-width="5.5"/>';
        s += '<ellipse cx="' + mx + '" cy="' + my + '" rx="12" ry="16" transform="rotate(18 ' + mx + ' ' + my + ')" fill="var(--marigold)" stroke="var(--ink)" stroke-width="5"/>';
        s += '<path d="M' + mx + ' ' + (my - 15) + ' Q' + (mx + 12) + ' ' + (my - 24) + ' ' + (mx + 17) + ' ' + (my - 14) + ' Q' + (mx + 7) + ' ' + (my - 10) + ' ' + mx + ' ' + (my - 15) + ' Z" fill="var(--leaf)" stroke="var(--ink)" stroke-width="3.5" stroke-linejoin="round"/>';
      } else {
        s += '<circle cx="' + a.h[0] + '" cy="' + a.h[1] + '" r="' + (a.fist ? 12.5 : 11.5) + '" fill="var(--skin)" stroke="var(--ink)" stroke-width="5.5"/>';
      }
    });
    return s;
  }

  function faceFor(jar) {
    var j = jar.jar, s = '';
    // cheeks
    var cheekR = j.mouth === 'smile' ? 10.5 : 9;
    s += '<circle cx="82" cy="204" r="' + cheekR + '" fill="#f0508a" opacity=".55"/><circle cx="178" cy="204" r="' + cheekR + '" fill="#f0508a" opacity=".55"/>';
    // eyes
    if (j.eyes === 'arcs') {
      s += '<path d="M91 184 Q106 170 121 184 M139 184 Q154 170 169 184" stroke="var(--ink)" stroke-width="8" stroke-linecap="round" fill="none"/>';
      s += '<circle cx="130" cy="160" r="5.5" fill="var(--red)" stroke="var(--ink)" stroke-width="3"/>';
    } else {
      s += '<circle cx="106" cy="182" r="15" fill="#fffaf0" stroke="var(--ink)" stroke-width="6"/><circle cx="154" cy="182" r="15" fill="#fffaf0" stroke="var(--ink)" stroke-width="6"/>';
      s += '<circle cx="108" cy="184" r="7" fill="var(--ink)"/><circle cx="152" cy="184" r="7" fill="var(--ink)"/>';
      s += '<circle cx="111" cy="180" r="2.4" fill="#fff"/><circle cx="155" cy="180" r="2.4" fill="#fff"/>';
    }
    // brows
    var brows = {
      king: '<path d="M87 158 Q104 146 122 154 M173 158 Q156 146 138 154" stroke="var(--ink)" stroke-width="8" stroke-linecap="round" fill="none"/>',
      happy: '<path d="M87 155 Q104 143 122 151 M173 155 Q156 143 138 151" stroke="var(--ink)" stroke-width="8" stroke-linecap="round" fill="none"/>',
      elder: '<path d="M88 156 Q104 148 120 154 M172 156 Q156 148 140 154" stroke="var(--ink)" stroke-width="7" stroke-linecap="round" fill="none"/>',
      tough: '<path d="M86 150 L122 164 M174 150 L138 164" stroke="var(--ink)" stroke-width="9" stroke-linecap="round" fill="none"/>',
      fiery: '<path d="M84 148 L122 163 M176 148 L138 163" stroke="var(--ink)" stroke-width="9.5" stroke-linecap="round" fill="none"/>',
      sunny: '<path d="M89 157 Q104 147 120 155 M171 157 Q156 147 140 155" stroke="var(--ink)" stroke-width="7.5" stroke-linecap="round" fill="none"/>'
    };
    s += brows[j.brows] || brows.king;
    if (j.brows === 'elder') {
      s += '<g fill="none" stroke="var(--ink)" stroke-width="5.5"><circle cx="106" cy="182" r="21"/><circle cx="154" cy="182" r="21"/><path d="M127 182 H133 M85 178 L72 174 M175 178 L188 174"/></g>';
    }
    // nose
    if (j.mouth === 'grin') {
      s += '<circle cx="130" cy="193" r="11" fill="var(--red)" stroke="var(--ink)" stroke-width="5.5"/>';
    } else {
      s += '<path d="M130 188 Q124 199 130 202 Q134 203 138 199" stroke="var(--ink)" stroke-width="6" stroke-linecap="round" fill="none"/>';
    }
    // mouth
    var mouth = {
      moustache: '<path d="M130 204 Q110 196 94 210 Q102 222 116 214 Q126 208 130 210 Q134 208 144 214 Q158 222 166 210 Q150 196 130 204 Z" fill="var(--ink)"/><path d="M120 218 Q130 226 140 218" stroke="var(--ink)" stroke-width="5.5" stroke-linecap="round" fill="none"/>',
      grin: '<path d="M108 208 Q130 242 152 208 Z" fill="#7a1f16" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/><ellipse cx="130" cy="226" rx="9" ry="5" fill="#f0508a"/>',
      gentle: '<path d="M118 212 Q130 222 142 212" stroke="var(--ink)" stroke-width="6" stroke-linecap="round" fill="none"/>',
      smirk: '<path d="M130 206 Q112 198 96 208 Q90 199 84 205 Q92 218 112 214 Q126 210 130 210 Q134 210 148 214 Q168 218 176 205 Q170 199 164 208 Q148 198 130 206 Z" fill="var(--ink)"/><path d="M122 220 Q132 228 144 220" stroke="var(--ink)" stroke-width="5.5" stroke-linecap="round" fill="none"/>',
      teeth: '<path d="M110 206 Q130 234 150 206 Z" fill="#7a1f16" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/><path d="M116 210 Q130 219 144 210 L142 217 Q130 226 118 217 Z" fill="#fffaf0" stroke="var(--ink)" stroke-width="3.5" stroke-linejoin="round"/>',
      smile: '<path d="M113 208 Q130 228 147 208" stroke="var(--ink)" stroke-width="6.5" stroke-linecap="round" fill="none"/>'
    };
    s += mouth[j.mouth] || mouth.smile;
    return s;
  }

  function hatFor(jar) {
    var j = jar.jar, te = jar.te, s = '';
    var base = '<rect x="92" y="84" width="76" height="24" rx="9" fill="' + j.lid + '" stroke="var(--ink)" stroke-width="7"/><g fill="#fff4dc" opacity=".85"><circle cx="104" cy="96" r="2.6"/><circle cx="117" cy="96" r="2.6"/><circle cx="130" cy="96" r="2.6"/><circle cx="143" cy="96" r="2.6"/><circle cx="156" cy="96" r="2.6"/></g>';
    if (j.hat === 'turban') {
      s += '<path d="M88 88 Q78 44 130 34 Q182 44 172 88 Q150 76 130 78 Q110 76 88 88 Z" fill="#ffb703" stroke="var(--ink)" stroke-width="7" stroke-linejoin="round"/>';
      s += '<path d="M100 64 Q130 48 160 64" stroke="#c9282d" stroke-width="9" stroke-linecap="round" fill="none"/>';
      s += '<path d="M130 36 Q124 24 134 17 Q141 28 130 36 Z" fill="#fff4dc" stroke="var(--ink)" stroke-width="5" stroke-linejoin="round"/>';
      s += '<circle cx="130" cy="62" r="11" fill="#c9282d" stroke="var(--ink)" stroke-width="5"/><circle cx="126.5" cy="58.5" r="3" fill="#fff4dc"/>';
    } else if (j.hat === 'jester') {
      s += '<path d="M104 74 Q78 52 54 64 Q72 82 92 94 Z" fill="#0e8f8b" stroke="var(--ink)" stroke-width="7" stroke-linejoin="round"/>';
      s += '<path d="M156 74 Q182 52 206 64 Q188 82 168 94 Z" fill="#cc2925" stroke="var(--ink)" stroke-width="7" stroke-linejoin="round"/>';
      s += '<path d="M98 88 Q98 60 130 54 Q162 60 162 88 Q146 78 130 80 Q114 78 98 88 Z" fill="#ffb703" stroke="var(--ink)" stroke-width="7" stroke-linejoin="round"/>';
      s += '<circle cx="54" cy="64" r="11" fill="#ffd34d" stroke="var(--ink)" stroke-width="6"/><circle cx="206" cy="64" r="11" fill="#ffd34d" stroke="var(--ink)" stroke-width="6"/>';
      s += '<path d="M49 64 H59 M201 64 H211" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round"/>';
    } else if (j.hat === 'bun') {
      s += base;
      s += '<path d="M158 56 L184 42" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/><circle cx="186" cy="41" r="6" fill="var(--marigold)" stroke="var(--ink)" stroke-width="4"/>';
      s += '<circle cx="130" cy="58" r="27" fill="#f1e7d0" stroke="var(--ink)" stroke-width="7"/>';
      s += '<path d="M112 54 Q123 43 137 48 M114 67 Q128 58 143 66 M130 47 Q141 54 138 67" stroke="#c9b896" stroke-width="4.5" stroke-linecap="round" fill="none"/>';
    } else if (j.hat === 'headband') {
      s += base;
      s += '<path d="M176 68 Q204 54 221 62 Q201 72 188 86 Z" fill="#cc2925" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/>';
      s += '<path d="M177 79 Q204 92 214 110 Q192 102 178 90 Z" fill="#cc2925" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/>';
      s += '<path d="M94 84 Q92 68 104 64 Q130 58 156 64 Q168 68 166 84 Q130 74 94 84 Z" fill="#cc2925" stroke="var(--ink)" stroke-width="7" stroke-linejoin="round"/>';
      s += '<circle cx="172" cy="72" r="10" fill="#cc2925" stroke="var(--ink)" stroke-width="6"/>';
      s += '<path d="M112 74 Q130 69 148 74" stroke="#ffd15c" stroke-width="4" stroke-linecap="round" fill="none"/>';
    } else if (j.hat === 'flames') {
      s += base;
      s += '<path d="M102 86 Q88 64 102 46 Q114 62 120 86 Z" fill="#ff8a1e" stroke="var(--ink)" stroke-width="7" stroke-linejoin="round"/>';
      s += '<path d="M160 86 Q172 62 188 52 Q190 72 172 86 Z" fill="#ff8a1e" stroke="var(--ink)" stroke-width="7" stroke-linejoin="round"/>';
      s += '<path d="M130 88 Q104 58 128 22 Q132 42 148 38 Q168 60 154 88 Z" fill="#cc2925" stroke="var(--ink)" stroke-width="7" stroke-linejoin="round"/>';
      s += '<path d="M130 82 Q118 66 132 46 Q146 64 140 82 Z" fill="#ffb703"/>';
    } else {
      s += base;
      s += '<circle cx="130" cy="62" r="42" fill="#ffd13b" stroke="var(--ink)" stroke-width="7"/>';
      s += '<circle cx="130" cy="62" r="28" fill="#fff3b0"/>';
      s += '<g stroke="#fffaf0" stroke-width="6" stroke-linecap="round"><path d="M142 62 H172 M137.7 54.3 L158.7 42.3 M130 50 V20 M122.3 54.3 L101.3 42.3 M118 62 H88 M122.3 69.7 L101.3 81.7 M130 74 V104 M137.7 69.7 L158.7 81.7"/></g>';
      s += '<circle cx="130" cy="62" r="11" fill="#ffb703" stroke="var(--ink)" stroke-width="5"/>';
      s += '<g fill="#fffaf0" stroke="var(--ink)" stroke-width="4"><circle cx="176" cy="104" r="7"/><circle cx="190" cy="94" r="6"/><circle cx="200" cy="106" r="5"/></g>';
    }
    return s;
  }

  function jarSVG(jar, mini, suffix) {
    var j = jar.jar;
    var uid = 'clip-' + jar.id + (mini ? '-m' : '') + (suffix || '');
    var fontSize = jar.te.length > 7 ? 22 : 25;
    var out = '<svg class="jar-svg' + (mini ? ' jar-svg--mini' : '') + '" viewBox="0 0 260 360" style="--sway-delay:inherit" role="img" aria-label="' + jar.en + ' jar puppet: ' + jar.role + '">';
    out += '<defs><clipPath id="' + uid + '"><path d="' + JAR_PATH + '"/></clipPath></defs>';
    out += '<rect x="46" y="3" width="168" height="10" rx="5" fill="var(--ink)"/><circle cx="46" cy="8" r="7.5" fill="var(--marigold)" stroke="var(--ink)" stroke-width="4.5"/><circle cx="214" cy="8" r="7.5" fill="var(--marigold)" stroke="var(--ink)" stroke-width="4.5"/>';
    out += '<path d="M70 14 L86 166 M190 14 L174 166" stroke="var(--ink)" stroke-width="3" opacity=".45" fill="none"/>';
    out += '<ellipse cx="130" cy="340" rx="84" ry="11" fill="var(--ink)" opacity=".16"/>';
    out += '<g class="puppet-sway">';
    out += armsFor(j.arms);
    out += '<rect x="74" y="308" width="42" height="20" rx="10" fill="#7a4320" stroke="var(--ink)" stroke-width="6" transform="rotate(-7 95 318)"/>';
    out += '<rect x="144" y="308" width="42" height="20" rx="10" fill="#7a4320" stroke="var(--ink)" stroke-width="6" transform="rotate(7 165 318)"/>';
    out += '<path d="' + JAR_PATH + '" fill="' + j.content + '" stroke="var(--ink)" stroke-width="7" stroke-linejoin="round"/>';
    out += '<g clip-path="url(#' + uid + ')">';
    out += patternShapes(j.pattern);
    out += '<rect x="74" y="156" width="16" height="88" rx="8" fill="#fff" opacity=".26"/><rect x="180" y="150" width="8" height="34" rx="4" fill="#fff" opacity=".2"/>';
    out += '<rect x="52" y="246" width="160" height="40" fill="#fff6e1" stroke="var(--ink)" stroke-width="5"/>';
    out += '<text x="130" y="' + (fontSize > 23 ? 274 : 272) + '" text-anchor="middle" font-family="var(--font-display)" font-weight="700" font-size="' + fontSize + '" fill="var(--ink)">' + jar.te + '</text>';
    out += '</g>';
    out += faceFor(jar);
    out += hatFor(jar);
    out += '</g></svg>';
    return out;
  }

  window.KaaramJars = { list: JARS, svg: jarSVG };
})();
