/* ==========================================================================
   JEEVIRAJ V — INTERACTIVE PORTFOLIO CONTROLLER
   ========================================================================== */

(() => {
  // ------------------------------------------------------------------------
  // 1. CINEMATIC GLITCH-SLICE PRELOADER (00 -> 100 -> Slice Glitch Reveal)
  // ------------------------------------------------------------------------
  const preloader = document.getElementById('preloader');
  const counterEl = document.getElementById('preloaderCounter');
  const skipBtn = document.getElementById('preloaderSkip');
  const heroPanelEl = document.getElementById('heroPanel');
  let progress = 0;
  let triggerHero3DEntry = () => {};

  if (heroPanelEl && (!window.location.hash || window.location.hash === '#home')) {
    heroPanelEl.classList.add('pre-entry');
  }

  function revealHero3D() {
    if (heroPanelEl) {
      heroPanelEl.classList.remove('pre-entry');
      heroPanelEl.classList.add('entered');
    }
    triggerHero3DEntry();
  }

  function dismissPreloader(instant = false) {
    if (!preloader) {
      revealHero3D();
      return;
    }
    if (instant) {
      preloader.style.display = 'none';
      preloader.classList.add('done');
      revealHero3D();
      return;
    }
    if (preloader.classList.contains('glitching') || preloader.classList.contains('done')) return;
    preloader.classList.add('glitching');
    setTimeout(() => {
      preloader.classList.add('done');
      revealHero3D();
      setTimeout(() => { preloader.style.display = 'none'; }, 420);
    }, 360);
  }

  if (window.location.hash && window.location.hash !== '#home') {
    dismissPreloader(true);
  } else if (preloader && counterEl) {
    const timer = setInterval(() => {
      progress += Math.floor(Math.random() * 18) + 14;
      if (progress >= 100) {
        progress = 100;
        counterEl.textContent = '100';
        clearInterval(timer);
        setTimeout(() => dismissPreloader(false), 140);
      } else {
        counterEl.textContent = String(progress).padStart(2, '0');
      }
    }, 40);

    if (skipBtn) skipBtn.addEventListener('click', () => dismissPreloader(false));
    setTimeout(() => dismissPreloader(false), 1150);
  }

  // ------------------------------------------------------------------------
  // 2. THREE.JS 3D WEBGL SCENE (Glowing Embers + 3D Cyber Geometry + Dolly)
  // ------------------------------------------------------------------------
  const threeCanvas = document.getElementById('threeBg');
  if (threeCanvas && typeof THREE !== 'undefined') {
    try {
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x050101, 0.018);

      const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 200);
      camera.position.set(0, 0, 28);

      const renderer = new THREE.WebGLRenderer({ canvas: threeCanvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);

      // Soft glowing circular ember texture
      const glowC = document.createElement('canvas');
      glowC.width = 64; glowC.height = 64;
      const gCtx = glowC.getContext('2d');
      const grad = gCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 110, 120, 1)');
      grad.addColorStop(0.32, 'rgba(239, 35, 60, 0.78)');
      grad.addColorStop(1, 'rgba(180, 10, 20, 0)');
      gCtx.fillStyle = grad;
      gCtx.fillRect(0, 0, 64, 64);
      const emberTex = new THREE.CanvasTexture(glowC);

      // 1,600 3D Crimson Embers floating in Z depth
      const pCount = 1600;
      const pPos = new Float32Array(pCount * 3);
      const pVel = new Float32Array(pCount);
      for (let i = 0; i < pCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 95;
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 70;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 70;
        pVel[i] = 0.015 + Math.random() * 0.045;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        size: 0.9,
        map: emberTex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0.85
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      // 3D Crimson Wireframe Cyber Polyhedra & Orbital Rings
      const cyberGroup = new THREE.Group();
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xff2e43, wireframe: true, transparent: true, opacity: 0.12 });
      const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x9b0f1e, wireframe: true, transparent: true, opacity: 0.16 });

      const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(9.5, 1), ringMat);
      ico.position.set(12, 2, -16);
      cyberGroup.add(ico);

      const torus = new THREE.Mesh(new THREE.TorusGeometry(14, 0.25, 8, 64), ringMat2);
      torus.position.set(-14, -4, -22);
      torus.rotation.x = 1.1;
      cyberGroup.add(torus);

      const oct = new THREE.Mesh(new THREE.OctahedronGeometry(5.5, 0), ringMat);
      oct.position.set(0, -14, -18);
      cyberGroup.add(oct);

      scene.add(cyberGroup);

      let mouseX = 0, mouseY = 0;
      window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      });

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });

      const clock = new THREE.Clock();
      function animate3D() {
        const t = clock.getElapsedTime();
        const scrollRatio = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);

        // Smooth camera dolly & mouse parallax
        camera.position.x += (mouseX * 2.4 - camera.position.x) * 0.04;
        camera.position.y += (-mouseY * 1.6 - scrollRatio * 8 - camera.position.y) * 0.04;
        camera.position.z += (28 - scrollRatio * 9 - camera.position.z) * 0.04;
        camera.lookAt(0, -scrollRatio * 4, 0);

        // Rotate 3D wireframes
        ico.rotation.y = t * 0.12;
        ico.rotation.x = t * 0.07;
        torus.rotation.z = t * 0.09;
        oct.rotation.y = -t * 0.18;
        oct.rotation.z = t * 0.1;

        // Drift 3D embers upward
        const attr = pGeo.getAttribute('position');
        for (let i = 0; i < pCount; i++) {
          let py = attr.getY(i) + pVel[i];
          if (py > 35) py = -35;
          attr.setY(i, py);
        }
        attr.needsUpdate = true;
        particles.rotation.y = t * 0.015;

        renderer.render(scene, camera);
        requestAnimationFrame(animate3D);
      }
      animate3D();
    } catch (err) {
      console.warn('WebGL fallback:', err);
    }
  }

  // ------------------------------------------------------------------------
  // 2B. HERO CENTER 3D CYBER CORE, GYROSCOPE & SHATTERED CRYSTAL SHARDS
  // ------------------------------------------------------------------------
  const hero3dCanvas = document.getElementById('hero3dCanvas');
  if (hero3dCanvas && heroPanelEl && typeof THREE !== 'undefined') {
    try {
      const hScene = new THREE.Scene();
      const hw = heroPanelEl.clientWidth || 1200;
      const hh = heroPanelEl.clientHeight || 520;
      const hCam = new THREE.PerspectiveCamera(45, hw / hh, 0.1, 100);
      hCam.position.set(0, 0, 14);

      const hRenderer = new THREE.WebGLRenderer({ canvas: hero3dCanvas, alpha: true, antialias: true });
      hRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      hRenderer.setSize(hw, hh);

      // Cinematic Crimson + Rim Lighting for 3D Core
      hScene.add(new THREE.AmbientLight(0x2a0508, 1.4));
      const pLight1 = new THREE.PointLight(0xff2a3c, 5.5, 35);
      pLight1.position.set(4, 3, 7);
      hScene.add(pLight1);

      const pLight2 = new THREE.PointLight(0xff6b7a, 3.2, 28);
      pLight2.position.set(-5, -3, 5);
      hScene.add(pLight2);

      // 3D Cyber Core Assembly positioned cleanly at the X-intersection center
      const coreGroup = new THREE.Group();
      const desktopOffset = hw > 980 ? 0.5 : 0;
      coreGroup.position.set(desktopOffset, 0.15, -18); // Starts deep in Z for 3D entry!

      // Dark metallic faceted core
      const solidCoreMat = new THREE.MeshStandardMaterial({
        color: 0x160507,
        metalness: 0.85,
        roughness: 0.22,
        emissive: 0x3b040a,
        emissiveIntensity: 0.65,
        flatShading: true
      });
      const innerCore = new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 0), solidCoreMat);
      coreGroup.add(innerCore);

      // Glowing neon red wireframe outer shell
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xff2e43,
        wireframe: true,
        transparent: true,
        opacity: 0.65
      });
      const wireCage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.85, 1), wireMat);
      coreGroup.add(wireCage);

      // Gyroscope Orbital Ring 1
      const ringMatA = new THREE.MeshStandardMaterial({
        color: 0xff2e43,
        emissive: 0xb91c1c,
        emissiveIntensity: 0.8,
        metalness: 0.9,
        roughness: 0.15
      });
      const gyro1 = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.035, 12, 96), ringMatA);
      gyro1.rotation.x = 1.1;
      coreGroup.add(gyro1);

      // Gyroscope Orbital Ring 2 (Segmented wireframe look)
      const gyro2 = new THREE.Mesh(
        new THREE.TorusGeometry(3.35, 0.025, 10, 80),
        new THREE.MeshBasicMaterial({ color: 0xff6b7a, transparent: true, opacity: 0.42 })
      );
      gyro2.rotation.y = 0.85;
      coreGroup.add(gyro2);

      // Gyroscope Orbital Ring 3 (Outer tilted ring)
      const gyro3 = new THREE.Mesh(
        new THREE.TorusGeometry(4.05, 0.02, 8, 90),
        new THREE.MeshBasicMaterial({ color: 0xdc2626, wireframe: true, transparent: true, opacity: 0.24 })
      );
      gyro3.rotation.x = -0.6;
      gyro3.rotation.y = -0.5;
      coreGroup.add(gyro3);

      // Floating 3D Shattered Crystal Shards orbiting around the core
      const shardsGroup = new THREE.Group();
      const shardGeo = new THREE.TetrahedronGeometry(0.28, 0);
      const shardMat = new THREE.MeshStandardMaterial({
        color: 0x220609,
        emissive: 0xff2a3c,
        emissiveIntensity: 0.55,
        metalness: 0.9,
        roughness: 0.15,
        flatShading: true
      });
      const shards = [];
      for (let s = 0; s < 14; s++) {
        const m = new THREE.Mesh(shardGeo, shardMat);
        const angle = (s / 14) * Math.PI * 2;
        const radius = 2.6 + (s % 3) * 0.85;
        m.position.set(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.72,
          ((s % 4) - 1.5) * 0.8
        );
        m.scale.setScalar(0.65 + (s % 3) * 0.35);
        shardsGroup.add(m);
        shards.push({ mesh: m, angle, radius, speed: 0.35 + (s % 4) * 0.12, zOff: m.position.z });
      }
      coreGroup.add(shardsGroup);
      hScene.add(coreGroup);

      let targetZ = 0;
      let spinBoost = 0;
      let hMouseX = 0, hMouseY = 0;

      triggerHero3DEntry = () => {
        coreGroup.position.z = -18;
        targetZ = 0;
        spinBoost = 0.28;
      };

      heroPanelEl.addEventListener('mousemove', (e) => {
        const r = heroPanelEl.getBoundingClientRect();
        hMouseX = ((e.clientX - r.left) / r.width - 0.5) * 2;
        hMouseY = ((e.clientY - r.top) / r.height - 0.5) * 2;
      });

      heroPanelEl.addEventListener('click', () => {
        spinBoost = 0.22;
      });

      window.addEventListener('resize', () => {
        const nw = heroPanelEl.clientWidth || 1200;
        const nh = heroPanelEl.clientHeight || 520;
        hCam.aspect = nw / nh;
        hCam.updateProjectionMatrix();
        hRenderer.setSize(nw, nh);
        coreGroup.position.x = nw > 980 ? 0.5 : 0;
      });

      const hClock = new THREE.Clock();
      function animateHero3D() {
        const dt = hClock.getElapsedTime();
        spinBoost *= 0.94;

        // Smooth 3D entry zoom toward viewer
        coreGroup.position.z += (targetZ - coreGroup.position.z) * 0.08;
        coreGroup.position.y = 0.15 + Math.sin(dt * 1.4) * 0.12;

        // Cursor-reactive 3D rotation
        coreGroup.rotation.y += ((hMouseX * 0.45 - coreGroup.rotation.y) * 0.05) + spinBoost;
        coreGroup.rotation.x += (-hMouseY * 0.32 - coreGroup.rotation.x) * 0.05;

        innerCore.rotation.y = dt * 0.45;
        innerCore.rotation.x = dt * 0.28;
        wireCage.rotation.y = -dt * 0.32;
        wireCage.rotation.z = dt * 0.22;

        gyro1.rotation.z = dt * 0.65;
        gyro1.rotation.y = Math.sin(dt * 0.5) * 0.4;
        gyro2.rotation.x = dt * 0.52;
        gyro2.rotation.z = -dt * 0.35;
        gyro3.rotation.z = -dt * 0.25;

        shards.forEach((sh, idx) => {
          const a = sh.angle + dt * sh.speed;
          sh.mesh.position.x = Math.cos(a) * sh.radius;
          sh.mesh.position.y = Math.sin(a) * sh.radius * 0.72;
          sh.mesh.position.z = sh.zOff + Math.sin(dt * 1.8 + idx) * 0.45;
          sh.mesh.rotation.x = dt * 1.1 + idx;
          sh.mesh.rotation.y = dt * 0.8 + idx;
        });

        hRenderer.render(hScene, hCam);
        requestAnimationFrame(animateHero3D);
      }
      animateHero3D();
    } catch (err) {
      console.warn('Hero 3D fallback:', err);
    }
  }

  // True 3D Multi-Layer Hero Tilt & Card Specular Tracking
  const heroPanel = document.getElementById('heroPanel');
  const shardSvg = document.querySelector('.shard-x-svg');
  if (heroPanel) {
    heroPanel.addEventListener('mousemove', (e) => {
      const rect = heroPanel.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const rx = (ny - 0.5) * -7;
      const ry = (nx - 0.5) * 9;
      heroPanel.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      heroPanel.style.setProperty('--mx', `${nx * 100}%`);
      heroPanel.style.setProperty('--my', `${ny * 100}%`);
      if (shardSvg) {
        shardSvg.style.transform = `translateZ(14px) translate(${(nx - 0.5) * -18}px, ${(ny - 0.5) * -14}px) scale(1.03)`;
      }
    });
    heroPanel.addEventListener('mouseleave', () => {
      heroPanel.style.transform = 'rotateX(0deg) rotateY(0deg)';
      if (shardSvg) shardSvg.style.transform = 'translateZ(14px) translate(0, 0) scale(1)';
    });
  }

  // 3D Tilt for Hanging Portrait Frame & Stat/Honor Cards
  const hangingStage = document.querySelector('.hanging-stage');
  if (hangingStage) {
    hangingStage.addEventListener('mousemove', (e) => {
      const r = hangingStage.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -14;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 16;
      hangingStage.style.animationPlayState = 'paused';
      hangingStage.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    hangingStage.addEventListener('mouseleave', () => {
      hangingStage.style.transform = '';
      hangingStage.style.animationPlayState = 'running';
    });
  }

  document.querySelectorAll('.stat-box, .honor-card, .skill-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -7;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ------------------------------------------------------------------------
  // 3. PROJECTS DATA — 3D CAROUSEL & 6-CARD GRID (Includes CyberSec Toolkit)
  // ------------------------------------------------------------------------
  const projects = [
    {
      num: '01',
      tag: 'SECURITY SUITE • PYTHON • ML',
      title: 'CyberSec Toolkit',
      desc: 'All-in-one defensive operations platform with Explainable ML phishing detection, zero-knowledge breach audit, email MTA hop mapping, SSL/TLS grading, and REST APIs.',
      bullets: [
        'Explainable Machine Learning engine for phishing URL & payload scoring.',
        'Email MTA hop analyzer, server-side anti-quishing isolation & SSL/TLS grading.',
        'Multi-threaded network socket scanner, crypto utilities, Docker setup, and 35+ Pytest checks.'
      ],
      stack: ['Python 3.12', 'Flask 3.1', 'Explainable ML', 'Scapy', 'Docker', 'Pytest'],
      github: 'https://github.com/jeevicyber28/cybersec-toolkit',
      live: ''
    },
    {
      num: '02',
      tag: 'MINI SIEM • MITRE ATT&CK',
      title: 'Nightwatch SOC',
      desc: 'Lightweight SIEM & Incident Response platform automating log ingestion, ECS normalization, YAML detection rules, and stateful correlation.',
      bullets: [
        'Detects SSH Brute Force (T1110), Valid Account Compromise (T1078), SQLi (T1190), and PowerShell (T1059.001).',
        'Sliding-window threshold correlation engine paired with a live SOC command dashboard.',
        'Built-in safe Red Team synthetic telemetry generator with 100% free GitHub Pages live demo.'
      ],
      stack: ['Python', 'Flask', 'SQLite', 'YAML Rules', 'Chart.js', 'MITRE ATT&CK'],
      github: 'https://github.com/jeevicyber28/nightwatch-soc',
      live: 'https://jeevicyber28.github.io/nightwatch-soc/'
    },
    {
      num: '03',
      tag: 'ML NIDS • PACKET SNIFFING',
      title: 'AI-NIDS Intrusion Engine',
      desc: 'Machine learning network intrusion detection system classifying live Scapy wire traffic into NORMAL vs. ATTACK vectors in real time.',
      bullets: [
        'Trained Decision Tree & Random Forest models on NSL-KDD achieving >98% detection accuracy.',
        'Streams live packet metadata via Python FastAPI & WebSockets to a React/TypeScript dashboard.',
        'Stores classified network flows and threat alerts in persistent SQLite telemetry storage.'
      ],
      stack: ['Python', 'FastAPI', 'Scikit-learn', 'Scapy', 'React', 'TypeScript'],
      github: 'https://github.com/jeevicyber28/soc-nexus-ai-nids',
      live: ''
    },
    {
      num: '04',
      tag: 'FULL-STACK • YOLO VISION',
      title: 'HostelFix Campus Security',
      desc: 'Multi-role smart campus security & monitoring system with cryptographic QR gate passes and AI CCTV face & fire/smoke detection.',
      bullets: [
        '5-role RBAC architecture (Admin, Warden, Security, Student, Technician) backed by PostgreSQL & JWT.',
        'Cryptographically signed QR digital gate pass system preventing campus pass spoofing.',
        'Real-time YOLO + OpenCV CCTV pipeline paired with instant Telegram emergency alerting.'
      ],
      stack: ['Node.js', 'PostgreSQL', 'Python', 'YOLO', 'OpenCV', 'Socket.IO'],
      github: 'https://github.com/jeevicyber28',
      live: ''
    },
    {
      num: '05',
      tag: 'IJRES RESEARCH • THREAT INTEL',
      title: 'CyberGuard AI Research',
      desc: 'Peer-reviewed phishing detection research published in IJRES Vol. 16 Issue 2 combining NLP heuristics and behavioral URL profiling.',
      bullets: [
        'Dissects deceptive email headers, domain anomalies, and obfuscated URL vectors.',
        'Published officially in International Journal of Research in Engineering & Science (IJRES).',
        'High-precision threat classification capable of flagging zero-day spoofed portals.'
      ],
      stack: ['NLP', 'Python', 'Machine Learning', 'Threat Intel', 'IJRES'],
      github: 'https://github.com/jeevicyber28',
      live: ''
    },
    {
      num: '06',
      tag: 'SOC AUTOMATION • RAW SOCKETS',
      title: 'SOC Log & Packet Suite',
      desc: 'Low-level raw socket packet dissection and automated SIEM log parser mapping alerts directly to MITRE ATT&CK containment steps.',
      bullets: [
        'Low-level network sniffer extracting TCP/UDP payloads and suspicious anomalous bursts.',
        'Automated reconnaissance, port enumeration, and auth log brute-force detection pipeline.',
        'Modular Python CLI architecture designed for rapid Tier-1 SOC triage.'
      ],
      stack: ['Python', 'Raw Sockets', 'Linux', 'Bash', 'MITRE ATT&CK'],
      github: 'https://github.com/jeevicyber28/soc-log-analyzer',
      live: ''
    }
  ];

  const carouselTrack = document.getElementById('carouselTrack');
  const carouselDots = document.getElementById('carouselDots');
  const gridView = document.getElementById('projectsGridView');
  const carouselStage = document.getElementById('carouselStage');
  let currentIdx = 0;

  function renderCarousel() {
    if (!carouselTrack) return;
    carouselTrack.innerHTML = '';
    carouselDots.innerHTML = '';

    projects.forEach((proj, idx) => {
      const card = document.createElement('div');
      card.className = 'c-card' + (idx === currentIdx ? ' active' : '');
      card.innerHTML = `
        <div>
          <div class="c-card-top">
            <span class="c-tag">${proj.tag}</span>
            <span class="c-num">${proj.num}</span>
          </div>
          <h3 class="c-title">${proj.title}</h3>
          <p class="c-desc">${proj.desc}</p>
        </div>
        <div class="c-footer">
          <span class="c-stack">${proj.stack.slice(0, 3).join(' · ')}</span>
          <span class="c-open">Inspect Case Study ↗</span>
        </div>
      `;
      card.addEventListener('click', () => {
        if (idx === currentIdx) {
          openProjectModal(proj);
        } else {
          currentIdx = idx;
          updateCarouselPositions();
        }
      });
      carouselTrack.appendChild(card);

      const dot = document.createElement('button');
      dot.className = 'c-dot' + (idx === currentIdx ? ' active' : '');
      dot.ariaLabel = `Select ${proj.title}`;
      dot.addEventListener('click', () => {
        currentIdx = idx;
        updateCarouselPositions();
      });
      carouselDots.appendChild(dot);
    });

    updateCarouselPositions();
  }

  function updateCarouselPositions() {
    const cards = carouselTrack.querySelectorAll('.c-card');
    const dots = carouselDots.querySelectorAll('.c-dot');
    const total = cards.length;
    const isMobile = window.innerWidth < 680;
    const spreadX = isMobile ? 210 : 320;

    cards.forEach((card, i) => {
      let offset = i - currentIdx;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const abs = Math.abs(offset);
      card.classList.toggle('active', offset === 0);

      if (abs > 2) {
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
        card.style.transform = `translateX(${offset * spreadX}px) scale(0.65)`;
        card.style.zIndex = '0';
      } else {
        const tx = offset * spreadX;
        const tz = -abs * 140;
        const ry = offset * -22;
        const scale = 1 - abs * 0.14;
        card.style.opacity = offset === 0 ? '1' : String(0.68 - abs * 0.18);
        card.style.pointerEvents = 'auto';
        card.style.transform = `translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${scale})`;
        card.style.zIndex = String(10 - abs);
      }
    });

    dots.forEach((d, i) => d.classList.toggle('active', i === currentIdx));
  }

  function renderProjectGrid() {
    if (!gridView) return;
    gridView.innerHTML = projects.map((p, idx) => `
      <div class="proj-grid-card" data-idx="${idx}">
        <div>
          <div class="c-card-top">
            <span class="c-tag">${p.tag}</span>
            <span class="c-num">${p.num}</span>
          </div>
          <h3 class="c-title">${p.title}</h3>
          <p class="c-desc">${p.desc}</p>
        </div>
        <div class="c-footer" style="margin-top:16px;">
          <span class="c-stack">${p.stack.slice(0, 3).join(' · ')}</span>
          <span class="c-open">Details ↗</span>
        </div>
      </div>
    `).join('');

    gridView.querySelectorAll('.proj-grid-card').forEach(el => {
      el.addEventListener('click', () => {
        openProjectModal(projects[Number(el.dataset.idx)]);
      });
    });
  }

  const prevBtn = document.getElementById('prevProjBtn');
  const nextBtn = document.getElementById('nextProjBtn');
  if (prevBtn) prevBtn.addEventListener('click', () => {
    currentIdx = (currentIdx - 1 + projects.length) % projects.length;
    updateCarouselPositions();
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    currentIdx = (currentIdx + 1) % projects.length;
    updateCarouselPositions();
  });

  window.addEventListener('resize', updateCarouselPositions);

  const viewSwitch = document.getElementById('projectViewSwitch');
  if (viewSwitch) {
    viewSwitch.querySelectorAll('.switch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        viewSwitch.querySelectorAll('.switch-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.mode;
        if (mode === 'grid') {
          carouselStage.classList.add('hidden');
          gridView.classList.remove('hidden');
        } else {
          gridView.classList.add('hidden');
          carouselStage.classList.remove('hidden');
          updateCarouselPositions();
        }
      });
    });
  }

  renderCarousel();
  renderProjectGrid();

  // ------------------------------------------------------------------------
  // 4. PROJECT DETAILS MODAL
  // ------------------------------------------------------------------------
  const projectModal = document.getElementById('projectModal');
  const closeProjectModal = document.getElementById('closeProjectModal');

  function openProjectModal(proj) {
    document.getElementById('pmTag').textContent = proj.tag;
    document.getElementById('pmTitle').textContent = proj.title;
    document.getElementById('pmDesc').textContent = proj.desc;
    document.getElementById('pmBullets').innerHTML = proj.bullets.map(b => `<li>${b}</li>`).join('');
    document.getElementById('pmTech').innerHTML = proj.stack.map(s => `<span>${s}</span>`).join('');

    let actions = `<a href="${proj.github}" target="_blank" rel="noopener" class="primary">View on GitHub ↗</a>`;
    if (proj.live) {
      actions += `<a href="${proj.live}" target="_blank" rel="noopener" class="secondary">Launch Live Demo ↗</a>`;
    }
    document.getElementById('pmActions').innerHTML = actions;
    projectModal.classList.add('open');
  }

  if (closeProjectModal) closeProjectModal.addEventListener('click', () => projectModal.classList.remove('open'));
  if (projectModal) projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) projectModal.classList.remove('open');
  });

  // ------------------------------------------------------------------------
  // 5. CAPABILITIES ACCORDION (Video 0:13-0:15)
  // ------------------------------------------------------------------------
  document.querySelectorAll('.acc-item').forEach(item => {
    const header = item.querySelector('.acc-header');
    header.addEventListener('click', () => {
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.acc-item').forEach(i => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });

  // ------------------------------------------------------------------------
  // 6. SCROLL REVEAL & ANIMATED SKILL PROGRESS BARS
  // ------------------------------------------------------------------------
  const skillCards = document.querySelectorAll('.skill-card');
  skillCards.forEach(card => {
    const fill = card.querySelector('.skill-bar-fill');
    const lvl = card.dataset.level || 85;
    if (fill) fill.style.width = `${lvl}%`;
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.05 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }

  // ------------------------------------------------------------------------
  // 7. CREDENTIALS FILTERING & LIGHTBOX MODAL
  // ------------------------------------------------------------------------
  const certTabs = document.getElementById('certTabs');
  const certSearch = document.getElementById('certSearchInput');
  const certCards = document.querySelectorAll('.cert-card');
  let activeCat = 'all';

  function filterCerts() {
    const q = (certSearch ? certSearch.value : '').toLowerCase().trim();
    certCards.forEach(card => {
      const cat = card.dataset.cat || '';
      const txt = card.textContent.toLowerCase();
      const matchCat = activeCat === 'all' || cat.includes(activeCat);
      const matchQuery = !q || txt.includes(q);
      card.style.display = (matchCat && matchQuery) ? '' : 'none';
    });
  }

  if (certTabs) {
    certTabs.querySelectorAll('.cert-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        certTabs.querySelectorAll('.cert-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeCat = tab.dataset.filter;
        filterCerts();
      });
    });
  }
  if (certSearch) certSearch.addEventListener('input', filterCerts);

  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const closeLightbox = document.getElementById('closeLightbox');

  document.querySelectorAll('[data-lightbox-img]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      lightboxImg.src = el.dataset.lightboxImg;
      lightboxTitle.textContent = el.dataset.lightboxTitle || 'Credential Preview';
      lightboxModal.classList.add('open');
    });
  });

  if (closeLightbox) closeLightbox.addEventListener('click', () => lightboxModal.classList.remove('open'));
  if (lightboxModal) lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) lightboxModal.classList.remove('open');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      projectModal.classList.remove('open');
      lightboxModal.classList.remove('open');
    }
  });

  // ------------------------------------------------------------------------
  // 8. MOBILE MENU, COPY BUTTONS & CONTACT FORM
  // ------------------------------------------------------------------------
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => mobileDrawer.classList.toggle('open'));
    mobileDrawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });
  }

  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
  }

  document.querySelectorAll('.quick-copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(btn.dataset.copy).then(() => {
        showToast(`Copied: ${btn.dataset.copy}`);
      });
    });
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cName').value.trim();
      const email = document.getElementById('cEmail').value.trim();
      const msg = document.getElementById('cMsg').value.trim();
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
      showToast('Opening your email client...');
      window.location.href = `mailto:jeevicyber28@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Active Navbar highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 160) {
        current = sec.id;
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });
})();
