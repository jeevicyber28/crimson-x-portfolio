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
  let startStatCounters = () => {};

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function bindKeyboardActivation(el, handler) {
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler(e);
      }
    });
  }

  if (heroPanelEl && (!window.location.hash || window.location.hash === '#home')) {
    heroPanelEl.classList.add('pre-entry');
  }

  function revealHero3D() {
    if (heroPanelEl) {
      heroPanelEl.classList.remove('pre-entry');
      heroPanelEl.classList.add('entered');
    }
    triggerHero3DEntry();
    startStatCounters();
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
  // 1B. SAKURA-RAIN FULL PORTFOLIO PETALS (Emerald Dusk Gold & Sakura Rose)
  // ------------------------------------------------------------------------
  if (typeof window.SakuraRain === 'function') {
    try {
      window.__sakuraRain = new window.SakuraRain({
        count: 38,
        speed: 0.85,
        wind: 0.22,
        size: [10, 20],
        colors: ['#ffe08a', '#f2c14e', '#e598a4', '#ffb7c9', '#d9a24a'],
        opacity: [0.42, 0.82],
        zIndex: 45,
        interactive: true,
        respectReducedMotion: true,
        autoStart: true
      });
    } catch (err) {
      console.warn('SakuraRain init fallback:', err);
    }
  }

  // ------------------------------------------------------------------------
  // 2. EMERALD DUSK 3D CHERRY-BLOSSOM FOREST & BIRDS (Whole-Portfolio Canvas)
  // ------------------------------------------------------------------------
  const cv = document.getElementById('gl');
  const scrollVeilEl = document.getElementById('emeraldScrollVeil');
  if (cv && typeof THREE !== 'undefined') {
    try {
      const PAL = [
        {
          n: 'Emerald Dusk',
          sky: ['#030f0d', '#0c3d36', '#1f7a64', '#d9a24a', '#ffe08a'],
          sun: ['#fff7c9', '#f2c14e'],
          trunk: '#04120f',
          bloom: '#a86a74',
          ground: '#04120f',
          bird: '#030e0c',
          bg: '#04110e',
          sh: '4,17,14',
          acc: '#ffe08a'
        }
      ];
      const cur = 0;
      function rng(s) {
        return () => {
          s |= 0;
          s = (s + 0x6D2B79F5) | 0;
          let t = Math.imul(s ^ (s >>> 15), 1 | s);
          t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
      }

      const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
      R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      const S = new THREE.Scene();
      const C = new THREE.PerspectiveCamera(55, 1, 0.1, 1000);
      S.fog = new THREE.Fog(0xffd27a, 6, 115);

      // Sky dome shader
      const U = {
        c0: { value: new THREE.Color() },
        c1: { value: new THREE.Color() },
        c2: { value: new THREE.Color() },
        c3: { value: new THREE.Color() },
        c4: { value: new THREE.Color() },
        s1: { value: new THREE.Color() },
        sg: { value: new THREE.Color() },
        sun: { value: new THREE.Vector3(0.35, 0.13, -1).normalize() }
      };
      const sky = new THREE.Mesh(
        new THREE.SphereGeometry(500, 32, 20),
        new THREE.ShaderMaterial({
          side: THREE.BackSide,
          depthWrite: false,
          fog: false,
          uniforms: U,
          vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
          fragmentShader: `varying vec3 vD;uniform vec3 c0,c1,c2,c3,c4,s1,sg,sun;
void main(){vec3 d=normalize(vD);float h=max(d.y,0.);
vec3 c=mix(c4,c3,smoothstep(0.,.08,h));c=mix(c,c2,smoothstep(.06,.28,h));c=mix(c,c1,smoothstep(.22,.6,h));c=mix(c,c0,smoothstep(.5,1.,h));
float s=max(dot(d,sun),0.);
c+=sg*(pow(s,5.)*.3+pow(s,50.)*.8);
for(int i=0;i<3;i++){float f=float(i);float y=.1+f*.085+.012*sin(d.x*(9.+f*4.)+f*2.);float band=exp(-pow((d.y-y)*(70.-f*12.),2.));c=mix(c,c1*.7,band*(.42-f*.08));}
c=mix(c,s1,smoothstep(.9983,.9989,s));
gl_FragColor=vec4(c,1.);}`
        })
      );
      S.add(sky);

      // Ground terrain
      const hF = (x, z) => Math.sin(x * 0.07) * 0.7 + Math.cos(z * 0.05 + 1.0) * 0.8;
      const gg = new THREE.PlaneGeometry(340, 340, 90, 90);
      gg.rotateX(-Math.PI / 2);
      const gp = gg.attributes.position;
      for (let i = 0; i < gp.count; i++) gp.setY(i, hF(gp.getX(i), gp.getZ(i)));
      gg.computeVertexNormals();
      const gm = new THREE.MeshBasicMaterial({ color: 0x000000 });
      S.add(new THREE.Mesh(gg, gm));

      // Procedural cherry-blossom trees (40 trees with InstancedMesh branches & blooms)
      const rnd = rng(7), br = [], bl = [], Y = new THREE.Vector3(0, 1, 0), X0 = new THREE.Vector3(1, 0, 0);
      let SC = 1;
      function grow(p, d, len, r, dep) {
        br.push([p.x, p.y, p.z, d.x, d.y, d.z, len, r]);
        const e = p.clone().addScaledVector(d, len);
        if (dep === 2) bl.push([e.x, e.y, e.z, 0.75 * SC]);
        if (dep <= 1) {
          for (let k = 0; k < 2; k++) {
            bl.push([
              e.x + (rnd() - 0.5) * 0.9 * SC,
              e.y + (rnd() - 0.5) * 0.9 * SC,
              e.z + (rnd() - 0.5) * 0.9 * SC,
              SC * (0.38 + rnd() * 0.35)
            ]);
          }
        }
        if (dep === 0) return;
        const n = rnd() < 0.2 ? 3 : 2;
        for (let i = 0; i < n; i++) {
          const u = new THREE.Vector3()
            .crossVectors(d, Math.abs(d.y) < 0.9 ? Y : X0)
            .normalize()
            .applyAxisAngle(d, (i / n) * 6.283 + rnd() * 1.3);
          const nd = d.clone().applyAxisAngle(u, 0.45 + rnd() * 0.5);
          nd.y += 0.14;
          nd.normalize();
          grow(e, nd, len * (0.72 + rnd() * 0.1), r * 0.68, dep - 1);
        }
      }
      for (let i = 0; i < 40; i++) {
        const z = -Math.pow(rnd(), 0.8) * 88 + 3;
        let x;
        if (z > -12) x = (rnd() < 0.5 ? -1 : 1) * (5 + rnd() * 10);
        else if (rnd() < 0.8) x = (rnd() < 0.5 ? -1 : 1) * (6 + rnd() * 48);
        else x = (rnd() - 0.5) * 34;
        SC = (0.9 + rnd() * 0.7) * (1 + (-z) / 55);
        const lean = new THREE.Vector3((rnd() - 0.5) * 0.25, 1, (rnd() - 0.5) * 0.25).normalize();
        grow(new THREE.Vector3(x, hF(x, z) - 0.2, z), lean, 2.3 * SC, 0.17 * SC, 6);
      }

      const cyl = new THREE.CylinderGeometry(0.68, 1, 1, 5);
      cyl.translate(0, 0.5, 0);
      const trunkM = new THREE.MeshBasicMaterial({ color: 0x000000 });
      const trunks = new THREE.InstancedMesh(cyl, trunkM, br.length);
      const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Pp = new THREE.Vector3(), Sv = new THREE.Vector3(), Dv = new THREE.Vector3();
      br.forEach((b, i) => {
        Dv.set(b[3], b[4], b[5]);
        Q.setFromUnitVectors(Y, Dv);
        M.compose(Pp.set(b[0], b[1], b[2]), Q, Sv.set(b[7], b[6], b[7]));
        trunks.setMatrixAt(i, M);
      });
      S.add(trunks);

      const bloomM = new THREE.MeshBasicMaterial({ color: 0x000000 });
      const blooms = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), bloomM, bl.length);
      const cc = new THREE.Color();
      bl.forEach((b, i) => {
        M.compose(Pp.set(b[0], b[1], b[2]), Q.identity(), Sv.setScalar(b[3]));
        blooms.setMatrixAt(i, M);
        cc.setScalar(0.7 + rnd() * 0.55);
        blooms.setColorAt(i, cc);
      });
      S.add(blooms);

      // Wind vertex shader sway
      const uW = { uTime: { value: 0 } };
      const swayF = (sh) => {
        sh.uniforms.uTime = uW.uTime;
        sh.vertexShader = sh.vertexShader
          .replace('#include <project_vertex>', `
 vec4 mvPosition=vec4(transformed,1.0);
 #ifdef USE_INSTANCING
 mvPosition=instanceMatrix*mvPosition;
 #endif
 vec4 wp=modelMatrix*mvPosition;
 float hh=min(max(wp.y,0.),22.);float f=hh*hh*.0024;
 float g=.5+.5*sin(uTime*.55+wp.z*.06-wp.x*.02);
 wp.x+=f*(.45+g*.9+.35*sin(uTime*1.5+wp.x*.22+wp.z*.14));
 wp.z+=f*.25*cos(uTime*1.2+wp.x*.17);
 wp.y-=f*.05*g;
 mvPosition=viewMatrix*wp;
 gl_Position=projectionMatrix*mvPosition;`)
          .replace('void main() {', 'uniform float uTime;\nvoid main() {');
      };
      trunkM.onBeforeCompile = swayF;
      bloomM.onBeforeCompile = swayF;

      // Flying bird flocks toward the sunset
      const wg = new THREE.BufferGeometry();
      wg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.3, 0, 0, 0.4, 1.4, 0, 0.25], 3));
      const birdM = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide });
      const flocks = [];
      const defs = [[-18, 9, -14, 7, 1, 6], [10, 13, -40, 6, 0.9, 5], [24, 8, 4, 5, 0.85, 8], [-40, 11, -60, 9, 1.2, 4], [-6, 6.5, 6, 1, 1.5, 9], [16, 12, -4, 1, 1.1, 7]];
      defs.forEach(([x, y, z, n, s, v]) => {
        const g = new THREE.Group();
        g.position.set(x, y, z);
        const bs = [];
        for (let k = 0; k < n; k++) {
          const b = new THREE.Group();
          const r = new THREE.Mesh(wg, birdM);
          const l = new THREE.Mesh(wg, birdM);
          l.scale.x = -1;
          b.add(r, l);
          b.scale.setScalar(s);
          const j = Math.ceil(k / 2);
          b.position.set((k % 2 ? 1 : -1) * j * 1.9 * s, (rnd() - 0.5) * 0.5, j * 1.6 * s);
          g.add(b);
          bs.push({ b, r, l, ph: rnd() * 6, f: 6 + rnd() * 3 });
        }
        S.add(g);
        flocks.push({ g, bs, v, y0: y, ph: rnd() * 6 });
      });

      // 950 WebGL wind-blown drifting petals
      const NP = 950, pp = new Float32Array(NP * 3), pr = new Float32Array(NP * 3);
      for (let i = 0; i < NP; i++) {
        pp.set([(rnd() - 0.5) * 80, rnd() * 22, -62 + rnd() * 80], i * 3);
        pr.set([rnd(), rnd(), rnd()], i * 3);
      }
      const pg = new THREE.BufferGeometry();
      pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
      pg.setAttribute('rnd', new THREE.BufferAttribute(pr, 3));
      const petalMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: uW.uTime,
          uScale: { value: 600 },
          uColor: { value: new THREE.Color() },
          uFog: { value: new THREE.Color() }
        },
        vertexShader: `attribute vec3 rnd;uniform float uTime,uScale;varying float vF;varying float vR;
void main(){vec3 p=position;
 p.x=mod(p.x+uTime*(2.4+rnd.x*2.6)+40.,80.)-40.;
 p.y=mod(p.y-uTime*(.8+rnd.x*.9),22.);
 p.x+=sin(uTime*.9+rnd.y*6.)*.8;p.z+=cos(uTime*.7+rnd.y*6.)*.8;p.y+=sin(uTime*1.4+rnd.y*9.)*.25;
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 gl_PointSize=(rnd.z*.4+.22)*uScale/(-mv.z);vF=smoothstep(10.,100.,-mv.z);vR=rnd.y*6.283+uTime*(1.+rnd.x);}`,
        fragmentShader: `uniform vec3 uColor,uFog;varying float vF;varying float vR;
void main(){vec2 c=gl_PointCoord-.5;float cs=cos(vR),sn=sin(vR);c=vec2(c.x*cs-c.y*sn,c.x*sn+c.y*cs);c.y*=1.7;
 float d=length(c);if(d>.5)discard;
 gl_FragColor=vec4(mix(uColor,uFog,vF),smoothstep(.5,.25,d)*.95);}`
      });
      S.add(new THREE.Points(pg, petalMat));

      function applyPal() {
        const P = PAL[cur];
        ['c0', 'c1', 'c2', 'c3', 'c4'].forEach((k, i) => U[k].value.set(P.sky[i]));
        U.s1.value.set(P.sun[0]);
        U.sg.value.set(P.sun[1]).multiplyScalar(0.55);
        S.fog.color.set(P.sky[4]);
        R.setClearColor(P.sky[4]);
        petalMat.uniforms.uColor.value.set(P.bloom).lerp(new THREE.Color(0xffffff), 0.55);
        petalMat.uniforms.uFog.value.set(P.sky[4]);
        gm.color.set(P.ground);
        trunkM.color.set(P.trunk);
        bloomM.color.set(P.bloom);
        birdM.color.set(P.bird);
      }
      applyPal();

      let mx = 0, my = 0, sx = 0, sy = 0;
      window.addEventListener('pointermove', (e) => {
        mx = e.clientX / window.innerWidth - 0.5;
        my = e.clientY / window.innerHeight - 0.5;
      });
      function fit() {
        const w = window.innerWidth || 1280;
        const h = window.innerHeight || 720;
        R.setSize(w, h, false);
        C.aspect = w / h;
        C.fov = w / h < 1 ? 75 : 55;
        C.updateProjectionMatrix();
        petalMat.uniforms.uScale.value = R.domElement.height / (2 * Math.tan((C.fov * Math.PI) / 360));
      }
      window.addEventListener('resize', fit);
      fit();

      const clk = new THREE.Clock();
      (function loop() {
        const dt = Math.min(0.05, clk.getDelta());
        const t = clk.elapsedTime;
        uW.uTime.value = t;
        sx += (mx - sx) * 0.05;
        sy += (my - sy) * 0.05;

        const scrollFrac = Math.min(1, window.scrollY / Math.max((document.documentElement.scrollHeight - window.innerHeight) || 1, 1));
        C.position.set(
          Math.sin(t * 0.12) * 1.6 + sx * 7,
          2.6 - sy * 1.2 + Math.sin(t * 0.2) * 0.15 + scrollFrac * 1.4,
          14 - Math.sin(t * 0.07) * 1.5 - scrollFrac * 5.5
        );
        C.lookAt(sx * -3, 5.4 - scrollFrac * 0.9, -6);
        sky.position.copy(C.position);

        flocks.forEach((f) => {
          f.g.position.z -= f.v * dt;
          f.g.position.x += Math.sin(t * 0.3 + f.ph) * dt * 0.6;
          f.g.position.y = f.y0 + Math.sin(t * 0.8 + f.ph) * 0.5;
          if (f.g.position.z < -125) f.g.position.z = 14;
          f.bs.forEach((o) => {
            const a = Math.sin(t * o.f + o.ph) * 0.65;
            o.r.rotation.z = a;
            o.l.rotation.z = -a;
            o.b.position.y += Math.sin(t * 1.7 + o.ph) * 0.002;
          });
        });

        R.render(S, C);
        requestAnimationFrame(loop);
      })();
    } catch (err) {
      console.warn('Emerald Dusk WebGL fallback:', err);
    }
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
  let dragOffsetPx = 0;
  let isDragging = false;
  let startX = 0;
  let hasDragged = false;

  if (carouselStage && !carouselStage.querySelector('.swipe-hint')) {
    const hint = document.createElement('div');
    hint.className = 'swipe-hint';
    hint.textContent = '← SWIPE OR DRAG IN 3D TO EXPLORE →';
    carouselStage.appendChild(hint);
  }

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
            <span class="c-tag">${escapeHtml(proj.tag)}</span>
            <span class="c-num">${escapeHtml(proj.num)}</span>
          </div>
          <h3 class="c-title">${escapeHtml(proj.title)}</h3>
          <p class="c-desc">${escapeHtml(proj.desc)}</p>
        </div>
        <div class="c-footer">
          <span class="c-stack">${escapeHtml(proj.stack.slice(0, 3).join(' · '))}</span>
          <span class="c-open">Inspect Case Study ↗</span>
        </div>
      `;
      const activateCard = () => {
        if (hasDragged) return;
        if (idx === currentIdx) {
          openProjectModal(proj);
        } else {
          currentIdx = idx;
          updateCarouselPositions();
        }
      };
      card.addEventListener('click', activateCard);
      bindKeyboardActivation(card, activateCard);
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
    const fractionalShift = dragOffsetPx / spreadX;

    cards.forEach((card, i) => {
      let offset = i - currentIdx;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;
      const liveOffset = offset + fractionalShift;
      const abs = Math.abs(liveOffset);

      card.classList.toggle('active', Math.abs(offset) === 0 && !isDragging);

      if (abs > 2.4) {
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
        card.style.transform = `translateX(${liveOffset * spreadX}px) scale(0.65)`;
        card.style.zIndex = '0';
      } else {
        const tx = liveOffset * spreadX;
        const tz = -abs * 145;
        const ry = liveOffset * -24;
        const rx = isDragging ? Math.min(8, Math.abs(fractionalShift) * 6) : 0;
        const scale = Math.max(0.65, 1 - abs * 0.14);
        card.style.opacity = String(Math.max(0.12, 1 - abs * 0.34));
        card.style.pointerEvents = 'auto';
        card.style.transform = `translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) rotateX(${rx}deg) scale(${scale})`;
        card.style.zIndex = String(Math.round(20 - abs * 4));
      }
    });

    dots.forEach((d, i) => d.classList.toggle('active', i === currentIdx));
  }

  // Interactive Pointer / Touch Swipe & Trackpad Wheel for 3D Carousel
  if (carouselStage) {
    const startDrag = (clientX) => {
      isDragging = true;
      hasDragged = false;
      startX = clientX;
      dragOffsetPx = 0;
      carouselStage.classList.add('dragging');
    };
    const moveDrag = (clientX) => {
      if (!isDragging) return;
      dragOffsetPx = clientX - startX;
      if (Math.abs(dragOffsetPx) > 8) hasDragged = true;
      updateCarouselPositions();
    };
    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      carouselStage.classList.remove('dragging');
      if (dragOffsetPx < -60) {
        currentIdx = (currentIdx + 1) % projects.length;
      } else if (dragOffsetPx > 60) {
        currentIdx = (currentIdx - 1 + projects.length) % projects.length;
      }
      dragOffsetPx = 0;
      updateCarouselPositions();
      setTimeout(() => { hasDragged = false; }, 60);
    };

    carouselStage.addEventListener('mousedown', (e) => {
      if (e.target.closest('.carousel-nav') || e.target.closest('.c-dot')) return;
      startDrag(e.clientX);
    });
    window.addEventListener('mousemove', (e) => moveDrag(e.clientX));
    window.addEventListener('mouseup', endDrag);

    carouselStage.addEventListener('touchstart', (e) => {
      if (e.touches.length) startDrag(e.touches[0].clientX);
    }, { passive: true });
    carouselStage.addEventListener('touchmove', (e) => {
      if (e.touches.length) moveDrag(e.touches[0].clientX);
    }, { passive: true });
    carouselStage.addEventListener('touchend', endDrag);

    let wheelLock = false;
    carouselStage.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) > 18 && !wheelLock) {
        e.preventDefault();
        wheelLock = true;
        currentIdx = e.deltaX > 0
          ? (currentIdx + 1) % projects.length
          : (currentIdx - 1 + projects.length) % projects.length;
        updateCarouselPositions();
        setTimeout(() => { wheelLock = false; }, 320);
      }
    }, { passive: false });
  }

  function renderProjectGrid() {
    if (!gridView) return;
    gridView.innerHTML = projects.map((p, idx) => `
      <div class="proj-grid-card" data-idx="${idx}">
        <div>
          <div class="c-card-top">
            <span class="c-tag">${escapeHtml(p.tag)}</span>
            <span class="c-num">${escapeHtml(p.num)}</span>
          </div>
          <h3 class="c-title">${escapeHtml(p.title)}</h3>
          <p class="c-desc">${escapeHtml(p.desc)}</p>
        </div>
        <div class="c-footer" style="margin-top:16px;">
          <span class="c-stack">${escapeHtml(p.stack.slice(0, 3).join(' · '))}</span>
          <span class="c-open">Details ↗</span>
        </div>
      </div>
    `).join('');

    gridView.querySelectorAll('.proj-grid-card').forEach(el => {
      const openGridCard = () => openProjectModal(projects[Number(el.dataset.idx)]);
      el.addEventListener('click', openGridCard);
      bindKeyboardActivation(el, openGridCard);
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
    document.getElementById('pmBullets').innerHTML = proj.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('');
    document.getElementById('pmTech').innerHTML = proj.stack.map(s => `<span>${escapeHtml(s)}</span>`).join('');

    let actions = `<a href="${escapeHtml(proj.github)}" target="_blank" rel="noopener noreferrer" class="primary">View on GitHub ↗</a>`;
    if (proj.live) {
      actions += `<a href="${escapeHtml(proj.live)}" target="_blank" rel="noopener noreferrer" class="secondary">Launch Live Demo ↗</a>`;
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
    const allTab = certTabs.querySelector('[data-filter="all"]');
    if (allTab) allTab.textContent = `All Credentials (${certCards.length})`;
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
    const openLightbox = (e) => {
      if (e) e.preventDefault();
      lightboxImg.src = el.dataset.lightboxImg;
      lightboxTitle.textContent = el.dataset.lightboxTitle || 'Credential Preview';
      lightboxModal.classList.add('open');
    };
    el.addEventListener('click', openLightbox);
    bindKeyboardActivation(el, openLightbox);
  });

  if (closeLightbox) closeLightbox.addEventListener('click', () => lightboxModal.classList.remove('open'));
  if (lightboxModal) lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) lightboxModal.classList.remove('open');
  });

  // ------------------------------------------------------------------------
  // 8. MOBILE MENU, COPY BUTTONS & CONTACT FORM
  // ------------------------------------------------------------------------
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  function setMobileDrawer(open) {
    if (!mobileBtn || !mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
    mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => setMobileDrawer(!mobileDrawer.classList.contains('open')));
    mobileDrawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => setMobileDrawer(false));
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (projectModal) projectModal.classList.remove('open');
      if (lightboxModal) lightboxModal.classList.remove('open');
      setMobileDrawer(false);
    }
  });

  const toast = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  async function copyTextWithFallback(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    let ok = false;
    try {
      ta.select();
      ok = document.execCommand('copy');
    } finally {
      document.body.removeChild(ta);
    }
    if (!ok) throw new Error('Clipboard copy failed');
  }

  document.querySelectorAll('.quick-copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.copy;
      if (!value) return;
      copyTextWithFallback(value)
        .then(() => showToast(`Copied: ${value}`))
        .catch(() => showToast('Copy unavailable in this browser context'));
    });
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameEl = document.getElementById('cName');
      const emailEl = document.getElementById('cEmail');
      const msgEl = document.getElementById('cMsg');
      const name = nameEl ? nameEl.value.trim() : '';
      const email = emailEl ? emailEl.value.trim() : '';
      const msg = msgEl ? msgEl.value.trim() : '';
      if (!name || !email || !msg) {
        showToast('Please complete all fields before sending.');
        return;
      }
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
      showToast('Opening your email client...');
      window.location.href = `mailto:jeevicyber28@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // ------------------------------------------------------------------------
  // 2C. FOREGROUND HERO KINETIC TEXT TICKER & ANIMATED STAT COUNTERS
  // ------------------------------------------------------------------------
  const roleEl = document.querySelector('.hero-role');
  if (roleEl) {
    const roles = [
      'SOC & DFIR SPECIALIST  |  ETHICAL HACKER',
      'PENETRATION TESTER  |  TEAM BITBR34KERS',
      'AI & LLM SECURITY  |  CLLMSE CERTIFIED',
      'PYTHON AUTOMATION  |  MITRE ATT&CK'
    ];
    let rIdx = 0;
    setInterval(() => {
      roleEl.classList.add('switching');
      setTimeout(() => {
        rIdx = (rIdx + 1) % roles.length;
        roleEl.textContent = roles[rIdx];
        roleEl.classList.remove('switching');
      }, 280);
    }, 3200);
  }

  // Animated Stat Numbers Count-Up (starts once hero is revealed after preloader)
  let countersStarted = false;
  startStatCounters = () => {
    if (countersStarted) return;
    countersStarted = true;
    document.querySelectorAll('.stat-num').forEach((el) => {
      const rawText = el.textContent.trim();
      const hasPlus = rawText.includes('+');
      const numVal = parseFloat(rawText.replace('+', ''));
      const isFloat = rawText.includes('.');
      const padZero = rawText.startsWith('0') && !isFloat;
      if (isNaN(numVal)) return;

      let current = 0;
      const steps = 28;
      const inc = numVal / steps;
      const iv = setInterval(() => {
        current += inc;
        if (current >= numVal) {
          current = numVal;
          clearInterval(iv);
        }
        const formatted = isFloat
          ? current.toFixed(2)
          : (padZero ? String(Math.round(current)).padStart(2, '0') : String(Math.round(current)));
        el.innerHTML = formatted + (hasPlus ? '<span class="text-red">+</span>' : '');
      }, 35);
    });
  };
  if (preloader && (preloader.classList.contains('done') || preloader.style.display === 'none')) {
    startStatCounters();
  }

  // Keyboard Left/Right Arrow support for Projects 3D Carousel (skip inside inputs/modals)
  document.addEventListener('keydown', (e) => {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if ((projectModal && projectModal.classList.contains('open')) ||
        (lightboxModal && lightboxModal.classList.contains('open'))) return;
    if (e.key === 'ArrowRight') {
      currentIdx = (currentIdx + 1) % projects.length;
      updateCarouselPositions();
    } else if (e.key === 'ArrowLeft') {
      currentIdx = (currentIdx - 1 + projects.length) % projects.length;
      updateCarouselPositions();
    }
  });

  // Active Navbar highlight & gentle 3D scroll tilt on compact cards only
  const sections = document.querySelectorAll('section[id]');
  const scroll3DBlocks = document.querySelectorAll('.about-card, .acc-item, .contact-stack');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateScroll3D() {
    const vh = window.innerHeight || 900;
    const centerY = vh * 0.52;

    if (scrollVeilEl) {
      const veilAlpha = Math.min(0.76, Math.max(0, (window.scrollY - vh * 0.25) / (vh * 0.85)) * 0.76);
      scrollVeilEl.style.opacity = veilAlpha.toFixed(3);
    }

    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 160) {
        const activeId = sec.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
        });
      }
    });

    scroll3DBlocks.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.height > vh * 0.9) {
        el.style.transform = '';
        return;
      }
      const elCenter = rect.top + rect.height * 0.5;
      const dist = (elCenter - centerY) / vh;
      const clamped = Math.max(-1.0, Math.min(1.0, dist));

      if (Math.abs(clamped) < 0.28) {
        el.style.transform = 'perspective(1400px) rotateX(0deg) scale(1)';
      } else {
        const tilt = (clamped - Math.sign(clamped) * 0.28) * -6.0;
        const sc = Math.max(0.95, 1 - Math.abs(clamped - Math.sign(clamped) * 0.28) * 0.04);
        el.style.transform = `perspective(1400px) rotateX(${tilt.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      }
    });
  }

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(() => {
        updateScroll3D();
        scrollTicking = false;
      });
    }
  }, { passive: true });
  updateScroll3D();
})();
