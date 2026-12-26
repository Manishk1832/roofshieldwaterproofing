/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, '..', 'public', 'images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

// Helper to write SVG file
function writeSvg(filename, svgContent) {
  fs.writeFileSync(path.join(imagesDir, filename), svgContent.trim());
  console.log(`Created asset: ${filename}`);
}

// 1. Hero Poster SVG
writeSvg('hero-poster.svg', `
<svg width="1920" height="1080" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#050C18"/>
      <stop offset="60%" stop-color="#0A1E3D"/>
      <stop offset="100%" stop-color="#030811"/>
    </linearGradient>
    <linearGradient id="shieldGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#00A3FF" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#0052CC" stop-opacity="0.2"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="40%" r="50%">
      <stop offset="0%" stop-color="#0084FF" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
  </defs>
  
  <rect width="1920" height="1080" fill="url(#skyGrad)"/>
  <circle cx="960" cy="450" r="600" fill="url(#glow)"/>

  <!-- Architectural Building Outline -->
  <g stroke="#1E3A5F" stroke-width="1.5" fill="none" opacity="0.6">
    <line x1="200" y1="900" x2="1720" y2="900"/>
    <line x1="350" y1="900" x2="350" y2="400"/>
    <line x1="350" y1="400" x2="700" y2="400"/>
    <line x1="700" y1="400" x2="700" y2="900"/>

    <line x1="700" y1="900" x2="700" y2="280"/>
    <line x1="700" y1="280" x2="1220" y2="280"/>
    <line x1="1220" y1="280" x2="1220" y2="900"/>

    <line x1="1220" y1="900" x2="1220" y2="480"/>
    <line x1="1220" y1="480" x2="1570" y2="480"/>
    <line x1="1570" y1="480" x2="1570" y2="900"/>

    <!-- Grid architectural lines -->
    <path d="M720 320h480 M720 380h480 M720 440h480 M720 500h480 M720 560h480 M720 620h480 M720 680h480 M720 740h480 M720 800h480" stroke="#00A3FF" stroke-opacity="0.2"/>
  </g>

  <!-- Glowing Water Shield Hemisphere -->
  <path d="M 600 900 A 380 380 0 0 1 1320 900 Z" fill="url(#shieldGrad)" stroke="#38BDF8" stroke-width="3" opacity="0.85"/>
  <ellipse cx="960" cy="520" rx="360" ry="12" fill="#38BDF8" opacity="0.4"/>

  <!-- Water Drops / Rain Beading -->
  <circle cx="850" cy="380" r="4" fill="#38BDF8"/>
  <circle cx="920" cy="340" r="5" fill="#FFFFFF"/>
  <circle cx="1040" cy="360" r="4" fill="#38BDF8"/>
  <circle cx="1100" cy="420" r="6" fill="#FFFFFF"/>
  <circle cx="960" cy="300" r="7" fill="#38BDF8"/>

  <!-- Text Branding Accent -->
  <text x="960" y="980" font-family="system-ui, sans-serif" font-size="28" font-weight="600" fill="#94A3B8" text-anchor="middle" letter-spacing="6">
    ROOFSHIELD WATERPROOFING SOLUTIONS • CINEMATIC EXPERIENCE
  </text>
</svg>
`);

// 2. Services Images (SVG)
// Service 1: Roof and Terrace
writeSvg('service-roof-terrace.svg', `
<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B192C"/>
      <stop offset="100%" stop-color="#1E3E62"/>
    </linearGradient>
    <linearGradient id="membrane" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#00A8FF"/>
      <stop offset="100%" stop-color="#0066FF"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#bg)"/>
  
  <!-- Architectural terrace slab 3D isometric representation -->
  <g transform="translate(100, 100)">
    <!-- Base concrete slab -->
    <polygon points="300,50 550,180 300,320 50,180" fill="#223348" stroke="#38BDF8" stroke-width="2"/>
    <polygon points="50,180 300,320 300,380 50,240" fill="#172332"/>
    <polygon points="300,320 550,180 550,240 300,380" fill="#1C2E42"/>

    <!-- Waterproof Seamless Polymer Membrane Layer -->
    <polygon points="300,80 520,195 300,315 80,195" fill="url(#membrane)" opacity="0.85"/>
    <polygon points="80,195 300,315 300,325 80,205" fill="#0055D4"/>
    <polygon points="300,315 520,195 520,205 300,325" fill="#0044AA"/>

    <!-- Water droplet beads bouncing off surface -->
    <circle cx="280" cy="180" r="14" fill="#38BDF8" opacity="0.9"/>
    <circle cx="360" cy="150" r="10" fill="#7DD3FC" opacity="0.8"/>
    <circle cx="220" cy="220" r="12" fill="#BAE6FD" opacity="0.8"/>
    <circle cx="320" cy="240" r="8" fill="#38BDF8" opacity="0.9"/>

    <!-- Technical Cross Section Line Markers -->
    <line x1="560" y1="180" x2="620" y2="150" stroke="#FF6B35" stroke-width="2"/>
    <circle cx="620" cy="150" r="4" fill="#FF6B35"/>
    <text x="630" y="155" font-family="system-ui, sans-serif" font-size="14" font-weight="bold" fill="#FF6B35">5-LAYER COAT</text>

    <line x1="560" y1="210" x2="620" y2="210" stroke="#38BDF8" stroke-width="2"/>
    <circle cx="620" cy="210" r="4" fill="#38BDF8"/>
    <text x="630" y="215" font-family="system-ui, sans-serif" font-size="14" font-weight="bold" fill="#38BDF8">RCC ROOF SLAB</text>
  </g>
</svg>
`);

// Service 2: Wall Seepage
writeSvg('service-wall-seepage.svg', `
<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="wallBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#091428"/>
      <stop offset="100%" stop-color="#142B4D"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#wallBg)"/>
  
  <g transform="translate(150, 80)">
    <!-- Brickwork Structure -->
    <rect x="0" y="0" width="500" height="400" fill="#1C2D44" stroke="#2D4A70" stroke-width="2"/>
    <line x1="0" y1="80" x2="500" y2="80" stroke="#2D4A70" stroke-width="2"/>
    <line x1="0" y1="160" x2="500" y2="160" stroke="#2D4A70" stroke-width="2"/>
    <line x1="0" y1="240" x2="500" y2="240" stroke="#2D4A70" stroke-width="2"/>
    <line x1="0" y1="320" x2="500" y2="320" stroke="#2D4A70" stroke-width="2"/>

    <!-- Left side: Damp & Efflorescence, Right side: Sealed with Silane Nano Shield -->
    <rect x="0" y="0" width="250" height="400" fill="#162030" opacity="0.6"/>
    <path d="M 40 80 Q 90 120 70 200 Q 120 280 60 380" stroke="#3A5375" stroke-width="40" fill="none" opacity="0.4" stroke-linecap="round"/>
    <text x="30" y="40" font-family="system-ui, sans-serif" font-size="14" fill="#94A3B8">INTERNAL SEEPAGE</text>

    <!-- Right side: Protective Barrier -->
    <rect x="250" y="0" width="250" height="400" fill="#0088FF" fill-opacity="0.15"/>
    <line x1="250" y1="0" x2="250" y2="400" stroke="#00E5FF" stroke-width="3"/>
    
    <!-- Water repellent bead droplets on right -->
    <circle cx="320" cy="120" r="12" fill="#00E5FF" opacity="0.9"/>
    <circle cx="410" cy="180" r="16" fill="#38BDF8" opacity="0.9"/>
    <circle cx="350" cy="260" r="14" fill="#00E5FF" opacity="0.9"/>
    <text x="270" y="40" font-family="system-ui, sans-serif" font-size="14" font-weight="bold" fill="#00E5FF">NANO-SILANE BARRIER</text>
  </g>
</svg>
`);

// Service 3: PU Injection Grouting
writeSvg('service-injection-grouting.svg', `
<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="puBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#06101E"/>
      <stop offset="100%" stop-color="#112A4A"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#puBg)"/>

  <g transform="translate(100, 60)">
    <!-- Concrete Wall with Active Crack -->
    <rect x="100" y="50" width="400" height="380" fill="#1B2838" stroke="#334B68" stroke-width="2"/>
    <path d="M 280 50 L 290 140 L 315 230 L 290 320 L 310 430" stroke="#000" stroke-width="12" stroke-linecap="round"/>
    
    <!-- Expanding PU Polyurethane Foam (Yellow-Orange glowing) -->
    <path d="M 280 50 L 290 140 L 315 230 L 290 320 L 310 430" stroke="#FFB703" stroke-width="8" stroke-linecap="round" opacity="0.9"/>
    <circle cx="300" cy="230" r="30" fill="#FB8500" opacity="0.75"/>
    <circle cx="290" cy="140" r="22" fill="#FFB703" opacity="0.75"/>
    <circle cx="295" cy="320" r="26" fill="#FB8500" opacity="0.75"/>

    <!-- High-Pressure Injection Packer (Nozzle) -->
    <polygon points="450,210 330,225 330,235 450,250" fill="#94A3B8" stroke="#E2E8F0" stroke-width="2"/>
    <rect x="440" y="200" width="30" height="60" rx="4" fill="#475569"/>
    <line x1="470" y1="230" x2="560" y2="230" stroke="#FF6B35" stroke-width="6"/>

    <text x="350" y="200" font-family="system-ui, sans-serif" font-size="14" font-weight="bold" fill="#FFB703">100+ BAR HIGH PRESSURE</text>
    <text x="350" y="275" font-family="system-ui, sans-serif" font-size="13" fill="#94A3B8">EXPANDS 20X IN CONTACT WITH WATER</text>
  </g>
</svg>
`);

// Service 4: Basement Waterproofing
writeSvg('service-basement.svg', `
<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="baseBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#081220"/>
      <stop offset="100%" stop-color="#162E4E"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#baseBg)"/>

  <g transform="translate(100, 60)">
    <!-- Soil & Ground Water Side (Left) -->
    <rect x="0" y="40" width="220" height="420" fill="#18231E"/>
    <text x="30" y="80" font-family="system-ui, sans-serif" font-size="14" fill="#38BDF8">HIGH WATER TABLE</text>
    <!-- Water table waves -->
    <path d="M 20 120 Q 60 110 100 120 T 180 120" stroke="#0284C7" stroke-width="3" fill="none"/>
    <path d="M 20 160 Q 60 150 100 160 T 180 160" stroke="#0284C7" stroke-width="3" fill="none"/>

    <!-- Retaining Wall (Concrete) -->
    <rect x="220" y="40" width="120" height="420" fill="#2D3B48" stroke="#485B6F" stroke-width="2"/>
    
    <!-- Crystalline Negative-Side Treatment (Blue barrier layer) -->
    <rect x="340" y="40" width="20" height="420" fill="#00E5FF"/>
    
    <!-- Clean Dry Basement Interior (Right) -->
    <rect x="360" y="40" width="240" height="420" fill="#0D1B2A"/>
    <text x="400" y="240" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" fill="#FFFFFF">DRY BASEMENT</text>
    <text x="400" y="270" font-family="system-ui, sans-serif" font-size="13" fill="#38BDF8">CRYSTALLINE SLURRY</text>
  </g>
</svg>
`);

// Service 5: Industrial Waterproofing
writeSvg('service-industrial.svg', `
<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="indBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#061224"/>
      <stop offset="100%" stop-color="#1A3459"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#indBg)"/>

  <g transform="translate(100, 80)">
    <!-- Industrial Shed Corrugated Roof Profile -->
    <path d="M 0 250 L 100 100 L 500 100 L 600 250 L 500 250 L 450 160 L 150 160 L 100 250 Z" fill="#203348" stroke="#38BDF8" stroke-width="2"/>
    
    <!-- Industrial Polyurea Seamless Membrane Coating -->
    <path d="M 100 100 L 500 100" stroke="#FF6B35" stroke-width="8"/>
    <circle cx="200" cy="100" r="6" fill="#FFF"/>
    <circle cx="300" cy="100" r="6" fill="#FFF"/>
    <circle cx="400" cy="100" r="6" fill="#FFF"/>

    <text x="210" y="60" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" fill="#FF8C42">SEAMLESS METAL ROOF COATING</text>
    <text x="220" y="320" font-family="system-ui, sans-serif" font-size="14" fill="#94A3B8">WAREHOUSES • FACTORIES • PLANTS</text>
  </g>
</svg>
`);

// Service 6: Bathroom and Wet-Area Waterproofing
writeSvg('service-bathroom.svg', `
<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bathBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#09182E"/>
      <stop offset="100%" stop-color="#122A4E"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#bathBg)"/>

  <g transform="translate(120, 80)">
    <!-- Sunken Slab Detail -->
    <rect x="0" y="0" width="560" height="420" fill="#1C2D44" stroke="#2B466B" stroke-width="2"/>
    <!-- Drain Pipe penetration -->
    <rect x="250" y="150" width="60" height="270" fill="#334155" stroke="#64748B" stroke-width="2"/>
    <ellipse cx="280" cy="150" rx="30" ry="12" fill="#00E5FF"/>
    
    <!-- Waterproof Collar Bandage Around Drain -->
    <ellipse cx="280" cy="150" rx="55" ry="24" fill="none" stroke="#FF6B35" stroke-width="6"/>
    
    <!-- Flexible waterproof elastomeric tanking layer -->
    <path d="M 0 320 L 240 320 L 250 180 L 310 180 L 320 320 L 560 320" stroke="#0077FF" stroke-width="12" fill="none"/>

    <text x="180" y="70" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" fill="#38BDF8">SUNKEN SLAB & DRAIN COLLAR SEAL</text>
  </g>
</svg>
`);

// 3. Before and After Images
// Problem: Leakage
writeSvg('problem-leakage.svg', `
<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="600" fill="#1A1818"/>
  <rect x="50" y="50" width="700" height="500" fill="#2E2825" stroke="#4A3F3A" stroke-width="3"/>
  <!-- Paint flaking, cracks, brown damp water stains -->
  <path d="M 120 180 Q 250 280 400 160 Q 550 260 680 140 L 680 50 L 120 50 Z" fill="#423528" opacity="0.9"/>
  <path d="M 220 120 L 260 210 L 240 280 L 280 390 L 320 480" stroke="#1F150D" stroke-width="6" fill="none"/>
  <path d="M 450 100 L 480 230 L 440 310 L 470 420" stroke="#1F150D" stroke-width="5" fill="none"/>
  <!-- Water drops dripping from ceiling -->
  <circle cx="280" cy="410" r="10" fill="#6B7280" opacity="0.6"/>
  <circle cx="470" cy="440" r="12" fill="#6B7280" opacity="0.6"/>
  
  <rect x="80" y="80" width="160" height="38" rx="6" fill="#EF4444"/>
  <text x="160" y="105" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" fill="#FFFFFF" text-anchor="middle">BEFORE: SEVERE LEAK</text>
</svg>
`);

// Solution: Waterproofed
writeSvg('solution-waterproofed.svg', `
<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="solGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0A1E3D"/>
      <stop offset="100%" stop-color="#133668"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#solGrad)"/>
  <rect x="50" y="50" width="700" height="500" fill="#0D274D" stroke="#00A8FF" stroke-width="3"/>
  
  <!-- Seamless high performance membrane with clean gloss reflections -->
  <polygon points="100,450 700,450 650,250 150,250" fill="#0055D4"/>
  <line x1="150" y1="250" x2="650" y2="250" stroke="#38BDF8" stroke-width="4"/>
  
  <!-- Lotus effect water beads rolling effortlessly -->
  <circle cx="280" cy="340" r="16" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
  <circle cx="340" cy="320" r="10" fill="#7DD3FC"/>
  <circle cx="480" cy="360" r="20" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
  <circle cx="560" cy="330" r="14" fill="#7DD3FC"/>

  <rect x="80" y="80" width="220" height="38" rx="6" fill="#10B981"/>
  <text x="190" y="105" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" fill="#FFFFFF" text-anchor="middle">AFTER: ROOFSHIELD SYSTEM</text>
</svg>
`);

// 4. WebGL Fallback Image
writeSvg('water-shield-fallback.svg', `
<svg width="900" height="700" viewBox="0 0 900 700" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="shieldGlow3d" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0284C7" stop-opacity="0.6"/>
      <stop offset="80%" stop-color="#0A192F" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#050C18"/>
    </radialGradient>
  </defs>
  <rect width="900" height="700" fill="url(#shieldGlow3d)"/>
  
  <!-- 3D Geometric Architectural Wireframe -->
  <g transform="translate(200, 150)">
    <!-- Building Center -->
    <polygon points="250,50 420,150 250,250 80,150" fill="#1E3A5F" stroke="#38BDF8" stroke-width="2"/>
    <polygon points="80,150 250,250 250,450 80,350" fill="#112240" stroke="#38BDF8" stroke-width="2"/>
    <polygon points="250,250 420,150 420,350 250,450" fill="#172F50" stroke="#38BDF8" stroke-width="2"/>

    <!-- Translucent Water Forcefield Dome -->
    <path d="M 20 400 A 240 240 0 0 1 480 400 Z" fill="#00A8FF" fill-opacity="0.18" stroke="#00E5FF" stroke-width="3" stroke-dasharray="8 4"/>
    <ellipse cx="250" cy="400" rx="230" ry="40" fill="none" stroke="#38BDF8" stroke-width="2"/>
  </g>
</svg>
`);

console.log("All visual SVG assets generated successfully!");
