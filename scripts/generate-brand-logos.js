const fs = require('fs');
const path = require('path');

const logosDir = path.join(__dirname, '..', 'public', 'images', 'logos');
if (!fs.existsSync(logosDir)) {
  fs.mkdirSync(logosDir, { recursive: true });
}

// 1. Asian Paints (with iconic Ribbon & SmartCare Waterproofing)
const asianPaintsSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 84" width="280" height="84">
  <defs>
    <linearGradient id="apRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E51837"/>
      <stop offset="60%" stop-color="#DE123E"/>
      <stop offset="100%" stop-color="#BA0F33"/>
    </linearGradient>
    <linearGradient id="apWarmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFDD00"/>
      <stop offset="40%" stop-color="#FFA000"/>
      <stop offset="100%" stop-color="#FF5500"/>
    </linearGradient>
  </defs>

  <g transform="translate(6, 6)">
    <!-- Fluid 'ap' brush ribbon mark -->
    <g transform="translate(2, 2)">
      <!-- Outer red wave -->
      <path d="M 28 4 C 44 4 56 16 54 32 C 52 46 38 52 24 52 C 12 52 4 44 6 32 C 8 16 20 4 28 4 Z" fill="url(#apRedGrad)"/>
      <!-- Inner warm loop -->
      <path d="M 40 12 C 52 22 50 42 34 54 C 20 64 8 60 10 44 C 13 30 26 18 40 12 Z" fill="url(#apWarmGrad)" opacity="0.95"/>
      <!-- Purple/deep magenta blend fold -->
      <path d="M 24 20 C 32 20 38 28 36 36 C 34 44 24 46 18 40 C 14 34 16 20 24 20 Z" fill="#9C1C7D"/>
      <!-- Flowing tail -->
      <path d="M 32 46 C 40 46 48 52 50 58 C 51 63 47 66 41 66 C 32 66 24 58 26 51 C 27 47 29 46 32 46 Z" fill="#E51837"/>
    </g>

    <!-- Typography -->
    <g transform="translate(74, 10)">
      <!-- asian paints lowercase wordmark -->
      <text x="0" y="28" font-family="'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif" font-weight="800" font-size="28" fill="#1E293B" letter-spacing="-0.5">
        asian<tspan fill="#DE123E">paints</tspan>
      </text>
      <!-- SmartCare Waterproofing badge -->
      <g transform="translate(0, 36)">
        <rect x="0" y="0" width="165" height="18" rx="4" fill="#0284C7"/>
        <text x="82" y="13" font-family="'Segoe UI', Roboto, sans-serif" font-weight="800" font-size="10.5" fill="#FFFFFF" text-anchor="middle" letter-spacing="1.5">
          SMARTCARE
        </text>
      </g>
    </g>
  </g>
</svg>
`.trim();

// 2. Pidilite (matching reference: yellow sun circle + blue bridge arch + 'Pidilite' text)
const pidiliteSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 84" width="260" height="84">
  <defs>
    <linearGradient id="pidiCurve" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00AEEF"/>
      <stop offset="35%" stop-color="#0088D4"/>
      <stop offset="100%" stop-color="#005AA9"/>
    </linearGradient>
  </defs>

  <!-- Yellow Sun Circle -->
  <circle cx="130" cy="17" r="11" fill="#FFB800"/>

  <!-- Blue Sweeping Arch -->
  <path d="M 45 42 C 85 24 175 24 215 42 C 180 31 115 31 45 42 Z" fill="url(#pidiCurve)"/>
  <path d="M 38 45 C 80 29 180 29 222 45 C 185 36 100 36 38 45 Z" fill="#0082C8" opacity="0.6"/>

  <!-- Pidilite Wordmark -->
  <text x="130" y="74" text-anchor="middle" font-family="'Segoe UI', Roboto, 'Trebuchet MS', sans-serif" font-weight="800" font-size="33" fill="#002D72" letter-spacing="-0.3">
    Pidilite
  </text>
</svg>
`.trim();

// 3. FOSROC (matching reference: grey FOSROC banner + red running figure)
const fosrocSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 84" width="200" height="84">
  <!-- Top Dark Slate Header Box with FOSROC -->
  <rect x="44" y="6" width="112" height="22" rx="2" fill="#505459"/>
  <text x="100" y="22" text-anchor="middle" font-family="'Arial Black', 'Segoe UI Black', Arial, sans-serif" font-weight="900" font-size="14.5" fill="#FFFFFF" letter-spacing="1">
    FOSROC
  </text>

  <!-- Iconic Red Geometric Human Symbol -->
  <g fill="#E31B23" transform="translate(100, 32)">
    <!-- Central Head & Spine -->
    <rect x="-5" y="2" width="10" height="15"/>
    
    <!-- Left Arm Structure -->
    <path d="M -22 2 H -40 V 18 H -30 V 10 H -22 Z"/>
    
    <!-- Right Arm Structure -->
    <path d="M 22 2 H 40 V 18 H 30 V 10 H 22 Z"/>
    
    <!-- Left Leg Stepping Down -->
    <path d="M -5 17 H -18 V 33 H -40 V 44 H -28 V 26 H -5 Z"/>
    
    <!-- Right Leg Stepping Down -->
    <path d="M 5 17 H 18 V 33 H 40 V 44 H 28 V 26 H 5 Z"/>
  </g>
</svg>
`.trim();

// 4. Sika (matching reference: red triangle with yellow Sika script)
const sikaSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 84" width="190" height="84">
  <!-- Red Triangle -->
  <polygon points="95,6 150,76 40,76" fill="#E2001A"/>

  <!-- Yellow Stylized Script "Sika" inside triangle -->
  <g fill="#FFD100" transform="translate(6, 2)">
    <!-- 'S' script -->
    <path d="M 76 45 C 71 43 67 46 67 50 C 67 56 77 57 77 64 C 77 69 72 72 66 72 C 59 72 56 67 56 67 L 59 63 C 59 63 62 67 66 67 C 69 67 71 65 71 63 C 71 58 61 57 61 50 C 61 44 67 40 74 40 C 79 40 83 43 83 43 L 80 47 C 80 47 77 45 76 45 Z"/>
    <!-- 'i' dot and body -->
    <circle cx="85" cy="42" r="2.5"/>
    <rect x="83" y="47" width="4.5" height="23" rx="1"/>
    <!-- 'k' -->
    <path d="M 93 33 H 97.5 V 53 L 106 47 H 111.5 L 103 55.5 L 113 70 H 107 L 99 58.5 L 97.5 60.5 V 70 H 93 Z"/>
    <!-- 'a' -->
    <path d="M 120 55 C 115 55 111 58 111 63 C 111 67 115 71 121 71 C 124 71 127 69 128 67 V 70 H 132.5 V 47 H 128 V 55 Z M 121 67 C 118 67 116 65 116 63 C 116 60 118 58 121 58 C 125 58 128 60 128 63 C 128 65 125 67 121 67 Z"/>
  </g>

  <!-- Registered Trademark ® in Red on right -->
  <text x="156" y="42" font-family="Arial, sans-serif" font-weight="bold" font-size="13" fill="#E2001A">®</text>
</svg>
`.trim();

// 5. STP Limited (matching reference: red crest shield + STP Limited + Enhancing Structures' Life)
const stpLimitedSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 84" width="220" height="84">
  <!-- Red Shield Badge with STP -->
  <g transform="translate(110, 22)">
    <path d="M 0 -17 C 13 -17 19 -12 21 -5 C 21 10 11 20 0 25 C -11 20 -21 10 -21 -5 C -19 -12 -13 -17 0 -17 Z" fill="#B81D24"/>
    <text x="0" y="5" text-anchor="middle" font-family="'Arial Black', Arial, sans-serif" font-weight="900" font-size="11.5" fill="#FFFFFF" letter-spacing="1">
      STP
    </text>
    <text x="24" y="-7" font-family="Arial, sans-serif" font-weight="bold" font-size="7.5" fill="#B81D24">®</text>
  </g>

  <!-- STP Limited -->
  <text x="110" y="60" text-anchor="middle" font-family="'Segoe UI', Roboto, Arial, sans-serif" font-weight="800" font-size="16.5" fill="#B81D24" letter-spacing="0.2">
    STP Limited
  </text>

  <!-- Enhancing Structures' Life -->
  <text x="110" y="75" text-anchor="middle" font-family="'Brush Script MT', 'Dancing Script', 'Georgia', cursive, serif" font-style="italic" font-weight="700" font-size="12" fill="#8B151B">
    Enhancing Structures' Life
  </text>
</svg>
`.trim();

// 6. DR. FIXIT (matching reference: yellow background, engineer portrait, black DR. FIXIT, blue bottom banner)
const drFixitSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 84" width="240" height="84">
  <g transform="translate(10, 6)">
    <!-- Main Yellow Card Background -->
    <rect x="0" y="0" width="220" height="52" fill="#FFCD00" rx="3"/>

    <!-- Left: Smiling Engineer Mascot with Yellow Safety Hard-Hat -->
    <g transform="translate(6, 3)">
      <!-- White circular backdrop for portrait -->
      <circle cx="23" cy="23" r="20" fill="#FFFFFF"/>
      <!-- Face -->
      <ellipse cx="23" cy="25" rx="9" ry="11" fill="#FAD1B0"/>
      <!-- Yellow Hard Hat Helmet -->
      <path d="M 11 20 C 11 11 35 11 35 20 C 37 20 37 22 9 22 C 9 20 10 20 11 20 Z" fill="#FFB800" stroke="#CC8800" stroke-width="0.8"/>
      <path d="M 15 13 C 17 9 29 9 31 13 Z" fill="#FFD700"/>
      <!-- Goatee & Beard -->
      <path d="M 18 27 Q 23 29 28 27 Q 27 34 23 36 Q 19 34 18 27 Z" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="0.5"/>
      <!-- Eyes & Eyebrows -->
      <circle cx="20" cy="23" r="1.1" fill="#334155"/>
      <circle cx="26" cy="23" r="1.1" fill="#334155"/>
      <!-- Shirt & Blue Necktie -->
      <path d="M 14 36 L 23 32 L 32 36 L 32 42 L 14 42 Z" fill="#FFFFFF"/>
      <polygon points="23,33 21,41 23,43 25,41" fill="#005AA9"/>
    </g>

    <!-- Right: DR. FIXIT text -->
    <g transform="translate(58, 2)">
      <text x="6" y="20" font-family="'Arial Black', 'Impact', sans-serif" font-weight="900" font-size="15" fill="#0A0A0A" letter-spacing="0.5">DR.</text>
      <text x="6" y="44" font-family="'Arial Black', 'Impact', sans-serif" font-weight="900" font-size="28" fill="#0A0A0A" letter-spacing="-0.5">FIXIT<tspan font-size="13" dy="-13">®</tspan></text>
    </g>

    <!-- Dark Blue Footer Banner: WATERPROOFING EXPERT -->
    <rect x="0" y="52" width="220" height="18" fill="#002D62" rx="2"/>
    <text x="110" y="65" text-anchor="middle" font-family="'Arial Black', Arial, sans-serif" font-weight="900" font-size="8.8" fill="#FFFFFF" letter-spacing="1.2">
      WATERPROOFING EXPERT
    </text>
  </g>
</svg>
`.trim();

// 7. Berger HomeShield
const bergerSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 84" width="240" height="84">
  <g transform="translate(10, 10)">
    <!-- Berger Logo Mark -->
    <g transform="translate(15, 6)">
      <polygon points="20,0 40,16 20,32 0,16" fill="#0066B2"/>
      <polygon points="20,4 35,16 20,28 5,16" fill="#ED1C24"/>
      <circle cx="20" cy="16" r="6" fill="#FFFFFF"/>
    </g>
    <!-- Text -->
    <g transform="translate(65, 8)">
      <text x="0" y="24" font-family="'Segoe UI', Roboto, Arial, sans-serif" font-weight="900" font-size="26" fill="#0066B2" letter-spacing="0.5">
        Berger
      </text>
      <rect x="0" y="32" width="145" height="16" rx="3" fill="#ED1C24"/>
      <text x="72" y="44" font-family="'Segoe UI', Roboto, sans-serif" font-weight="800" font-size="9" fill="#FFFFFF" text-anchor="middle" letter-spacing="1">
        HOMESHIELD WATERPROOFING
      </text>
    </g>
  </g>
</svg>
`.trim();

// 8. Master Builders Solutions
const masterBuildersSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 84" width="240" height="84">
  <g transform="translate(10, 12)">
    <!-- Hexagon icon -->
    <g transform="translate(10, 4)">
      <polygon points="18,0 36,10 36,30 18,40 0,30 0,10" fill="#FFC800"/>
      <polygon points="18,6 30,13 30,27 18,34 6,27 6,13" fill="#2D3136"/>
    </g>
    <!-- Master Builders Solutions typography -->
    <g transform="translate(56, 12)">
      <text x="0" y="14" font-family="'Segoe UI Black', Arial, sans-serif" font-weight="900" font-size="14.5" fill="#2D3136" letter-spacing="0.5">
        MASTER BUILDERS
      </text>
      <text x="0" y="30" font-family="'Segoe UI', Arial, sans-serif" font-weight="800" font-size="12.5" fill="#FFC800" letter-spacing="1.5">
        SOLUTIONS
      </text>
    </g>
  </g>
</svg>
`.trim();

fs.writeFileSync(path.join(logosDir, 'asian-paints.svg'), asianPaintsSvg);
fs.writeFileSync(path.join(logosDir, 'pidilite.svg'), pidiliteSvg);
fs.writeFileSync(path.join(logosDir, 'fosroc.svg'), fosrocSvg);
fs.writeFileSync(path.join(logosDir, 'sika.svg'), sikaSvg);
fs.writeFileSync(path.join(logosDir, 'stp-limited.svg'), stpLimitedSvg);
fs.writeFileSync(path.join(logosDir, 'dr-fixit.svg'), drFixitSvg);
fs.writeFileSync(path.join(logosDir, 'berger.svg'), bergerSvg);
fs.writeFileSync(path.join(logosDir, 'master-builders.svg'), masterBuildersSvg);

console.log('Successfully written all 8 brand logo SVGs in:', logosDir);
