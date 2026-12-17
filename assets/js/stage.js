/* ==========================================================================
   MIEL LA PROMESA — Living WebGL Bee + Luminous Hexagonal Honeycomb Vectors
   + Fluid 60fps Particle Stage + Magnetic Tactile Buttons
   ========================================================================== */

(function () {
  "use strict";

  const WHATSAPP_MAIN = "573205765332";

  /* ------------------------------------------------------------------------
     01. FAST VESPER LOADER (~0.8s)
     ------------------------------------------------------------------------ */
  function initLoader(onComplete) {
    const loader = document.getElementById("vesper-loader");
    const canvas = document.getElementById("loader-canvas");
    const countEl = document.getElementById("loader-count");
    const fillEl = document.getElementById("loader-fill");
    if (!loader || !canvas) {
      if (onComplete) onComplete();
      return;
    }

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = (canvas.width = Math.floor(window.innerWidth * dpr));
    const h = (canvas.height = Math.floor(window.innerHeight * dpr));

    const STREAKS = 85;
    const ANGLE = -0.32;
    const cosA = Math.cos(ANGLE);
    const sinA = Math.sin(ANGLE);
    const colors = ["#ffd97d", "#f5b942", "#6cf3a3"];

    const streaks = Array.from({ length: STREAKS }, () => ({
      x: Math.random() * w * 1.4 - w * 0.2,
      y: Math.random() * h,
      len: 20 + Math.random() * 55,
      speed: 5 + Math.random() * 10,
      width: 0.7 + Math.random() * 1.3,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.25 + Math.random() * 0.6
    }));

    let progress = 0;
    let surge = 1;
    let done = false;
    let rafId = 0;

    function tick() {
      progress = Math.min(100, progress + (progress < 80 ? 5.2 : 3.5));
      if (progress >= 90) surge = Math.min(3.4, surge + 0.35);

      const padded = String(Math.floor(progress)).padStart(3, "0");
      if (countEl) countEl.innerHTML = padded + "<span>%</span>";
      if (fillEl) fillEl.style.width = progress.toFixed(1) + "%";

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < STREAKS; i++) {
        const s = streaks[i];
        const v = s.speed * surge;
        s.x += -sinA * v;
        s.y += cosA * v;
        if (s.y > h + 90 || s.x < -120 || s.x > w + 120) {
          s.x = Math.random() * w * 1.3 - w * 0.15;
          s.y = -40 - Math.random() * 120;
        }
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = s.alpha;
        ctx.lineWidth = s.width;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x + sinA * s.len * surge * 0.5, s.y - cosA * s.len * surge * 0.5);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (progress >= 100 && !done) {
        done = true;
        loader.classList.add("is-done");
        if (onComplete) onComplete();
        setTimeout(() => {
          cancelAnimationFrame(rafId);
          loader.style.display = "none";
        }, 500);
        return;
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     02. WEBGL LIVING BEE SHADER — Elevated & 100% Complete in Hero
     ------------------------------------------------------------------------ */
  const VERT_SRC = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      v_uv.y = 1.0 - v_uv.y;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision highp float;
    varying vec2 v_uv;
    uniform sampler2D u_tex;
    uniform vec2 u_res;
    uniform vec2 u_imgRes;
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform float u_scroll;

    float ellipseMask(vec2 p, vec2 c, vec2 r, float rot) {
      vec2 d = p - c;
      float cs = cos(rot), sn = sin(rot);
      vec2 q = vec2(d.x * cs - d.y * sn, d.x * sn + d.y * cs) / r;
      return smoothstep(1.0, 0.18, length(q));
    }

    vec2 rotateAround(vec2 p, vec2 pivot, float a) {
      vec2 d = p - pivot;
      float cs = cos(a), sn = sin(a);
      return pivot + vec2(d.x * cs - d.y * sn, d.x * sn + d.y * cs);
    }

    void main() {
      float viewAspect = u_res.x / max(u_res.y, 1.0);
      float imgAspect = u_imgRes.x / max(u_imgRes.y, 1.0);

      float beeVis = 1.0 - smoothstep(0.10, 0.72, u_scroll);
      if (beeVis <= 0.001) {
        gl_FragColor = vec4(0.0);
        return;
      }

      vec2 centered = v_uv - 0.5;
      float t = u_time;

      vec2 hover = vec2(
        sin(t * 1.15) * 0.0055 + cos(t * 0.62) * 0.0022,
        cos(t * 1.45) * 0.008 + sin(t * 2.8) * 0.0018
      );

      vec2 parallax = vec2(-u_mouse.x * 0.018, -u_mouse.y * 0.012);
      float scrollZoom = 1.0 + u_scroll * 0.20;

      // Compact jewel framing so ALL 6 legs, wings, antennae and abdomen stay 100% clear of header & bottom copy
      float scaleBase = (viewAspect < 1.0) ? 0.78 : 0.60;

      vec2 imgUV = centered;
      if (viewAspect > imgAspect) {
        imgUV.x *= viewAspect / imgAspect;
      } else {
        imgUV.y *= imgAspect / viewAspect;
      }

      imgUV = imgUV / (scaleBase * scrollZoom);
      float tilt = u_mouse.x * 0.038 + sin(t * 0.85) * 0.012;
      imgUV = rotateAround(imgUV, vec2(0.0), tilt);

      // Lifted cleanly into upper-center optical sweet spot (0.585 in Y -> bee centered at ~44% viewport height, legs end at ~68%)
      imgUV += vec2(0.49, 0.585) + hover + parallax + vec2(0.0, u_scroll * 0.14);

      if (imgUV.x < 0.0 || imgUV.x > 1.0 || imgUV.y < 0.0 || imgUV.y > 1.0) {
        gl_FragColor = vec4(0.0);
        return;
      }

      // Smooth anatomical masks (calibrated to hero-bee-dark.jpg)
      float wingZone = ellipseMask(imgUV, vec2(0.61, 0.25), vec2(0.22, 0.19), -0.45);
      float abdMask  = ellipseMask(imgUV, vec2(0.64, 0.62), vec2(0.16, 0.18), -0.45);
      float antMask  = ellipseMask(imgUV, vec2(0.245, 0.50), vec2(0.085, 0.12), 0.15);
      float legMask  = ellipseMask(imgUV, vec2(0.50, 0.74), vec2(0.21, 0.17), 0.0);

      vec2 sampleUV = imgUV;

      // Living abdomen breathing
      float breathWave = pow(sin(t * 3.4) * 0.5 + 0.5, 1.6);
      vec2 abdPivot = vec2(0.52, 0.50);
      sampleUV -= (sampleUV - abdPivot) * (breathWave * 0.024 * abdMask);
      sampleUV = rotateAround(sampleUV, abdPivot, (breathWave - 0.5) * 0.032 * abdMask);

      // Antennae sensing twitch
      float antTwitch = sin(t * 5.2) * 0.024 + sin(t * 13.7) * 0.01 * smoothstep(0.3, 1.0, sin(t * 1.3));
      sampleUV = rotateAround(sampleUV, vec2(0.31, 0.47), antTwitch * antMask);

      // Hovering legs micro-sway
      sampleUV.y += sin(t * 2.8 + imgUV.x * 12.0) * 0.006 * legMask;

      // Subtle mouse oil-pointer ripple on body
      vec2 mouseUV = u_mouse * 0.5 + 0.5;
      float md = length(imgUV - mouseUV);
      sampleUV += normalize(imgUV - mouseUV + 0.0001) * (sin(md * 24.0 - t * 4.5) * exp(-md * 5.0) * 0.0018);

      // Base body texture (fade static wings where the animated wing-beat fan takes over)
      vec3 bodyCol = texture2D(u_tex, clamp(sampleUV, 0.0, 1.0)).rgb;
      float staticWingCut = ellipseMask(imgUV, vec2(0.62, 0.24), vec2(0.18, 0.15), -0.52)
                          * smoothstep(0.46, 0.34, imgUV.y);
      vec3 col = bodyCol * (1.0 - staticWingCut * 0.88);

      // ---- REALISTIC RAPID HOVERING WING-BEAT FLIGHT FAN (5 translucent strokes) ----
      vec2 wingPivot = vec2(0.475, 0.405);
      float beatPhase = t * 44.0;
      float beatAmp = 0.30 + 0.06 * sin(t * 2.3); // ~35 deg visible flight arc!

      vec3 wingAccum = vec3(0.0);
      for (int k = 0; k < 5; k++) {
        float fk = float(k);
        float phaseOff = (fk - 2.0) * 0.42;
        float ang = sin(beatPhase + phaseOff) * beatAmp - 0.05;
        // 3D foreshortening as wing beats down/forward
        float strokeScale = 1.0 + sin(beatPhase + phaseOff) * 0.14;

        vec2 d = imgUV - wingPivot;
        d.y /= strokeScale;
        vec2 wUV = rotateAround(wingPivot + d, wingPivot, ang);

        // Only pull pixels strictly from the translucent wing silhouette (not body/abdomen)
        float srcWingMask = ellipseMask(wUV, vec2(0.62, 0.245), vec2(0.185, 0.155), -0.52)
                          * smoothstep(0.445, 0.36, wUV.y)
                          * smoothstep(0.45, 0.50, wUV.x);

        if (wUV.x > 0.0 && wUV.x < 1.0 && wUV.y > 0.0 && wUV.y < 1.0 && srcWingMask > 0.01) {
          vec3 wSample = texture2D(u_tex, wUV).rgb;
          float wWeight = (k == 2) ? 0.52 : (k == 1 || k == 3) ? 0.30 : 0.16;
          // Iridescent golden-amber & subtle cyan flight shimmer on moving wing
          float glint = pow(max(0.0, sin(wUV.x * 24.0 - wUV.y * 18.0 - t * 9.0 + fk * 0.9)), 5.0);
          vec3 shimmer = (vec3(1.0, 0.86, 0.50) * 0.34 + vec3(0.45, 0.96, 0.72) * 0.16) * glint;
          wingAccum += (wSample + shimmer * dot(wSample, vec3(0.3, 0.6, 0.1))) * srcWingMask * wWeight;
        }
      }

      // Composite translucent beating wing fan cleanly over the body
      col += wingAccum * 1.15;

      float lightDist = length(imgUV - (vec2(0.5, 0.42) + u_mouse * 0.18));
      col += col * vec3(1.0, 0.82, 0.42) * (exp(-lightDist * 2.4) * 0.14);

      float luma = max(col.r, max(col.g, col.b));
      float edgeFade = smoothstep(0.0, 0.06, imgUV.x) * smoothstep(1.0, 0.94, imgUV.x)
                     * smoothstep(0.0, 0.06, imgUV.y) * smoothstep(1.0, 0.94, imgUV.y);
      float alpha = smoothstep(0.02, 0.13, luma) * edgeFade * beeVis;

      gl_FragColor = vec4(col * beeVis, alpha);
    }
  `;

  function createWebGLBeeRenderer(img) {
    const glCanvas = document.createElement("canvas");
    const gl = glCanvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "high-performance" });
    if (!gl) return null;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    }

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    try {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    } catch (e) {
      return null;
    }

    const locPos = gl.getAttribLocation(prog, "a_pos");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uImgRes = gl.getUniformLocation(prog, "u_imgRes");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uScroll = gl.getUniformLocation(prog, "u_scroll");

    return {
      canvas: glCanvas,
      render(w, h, time, mx, my, scrollNorm) {
        if (glCanvas.width !== w || glCanvas.height !== h) {
          glCanvas.width = w;
          glCanvas.height = h;
        }
        gl.viewport(0, 0, w, h);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(prog);
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.enableVertexAttribArray(locPos);
        gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.uniform2f(uRes, w, h);
        gl.uniform2f(uImgRes, img.naturalWidth || 1600, img.naturalHeight || 900);
        gl.uniform1f(uTime, time);
        gl.uniform2f(uMouse, mx, my);
        gl.uniform1f(uScroll, scrollNorm);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    };
  }

  /* ------------------------------------------------------------------------
     03. LIVING STAGE: SEMI-TRANSPARENT ILLUMINATED HONEYCOMB VECTORS + BEE + PARTICLES
     ------------------------------------------------------------------------ */
  function initLivingStage() {
    const canvas = document.getElementById("living-stage");
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let W = 0;
    let H = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = canvas.width = Math.floor(window.innerWidth * dpr);
      H = canvas.height = Math.floor(window.innerHeight * dpr);
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const beeImg = new Image();
    let beeLoaded = false;
    let glBee = null;

    beeImg.onload = function () {
      beeLoaded = true;
      glBee = createWebGLBeeRenderer(beeImg);
    };
    beeImg.src = "assets/images/hero-bee-dark.jpg";

    const mouse = { tx: 0, ty: 0, x: 0, y: 0 };
    window.addEventListener("pointermove", (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });

    let targetScroll = 0;
    let smoothScroll = 0;
    function updateScrollTarget() {
      const tracks = document.querySelector(".scroll-tracks");
      if (!tracks) return;
      const maxTrack = Math.max(tracks.offsetHeight - window.innerHeight, 1);
      targetScroll = Math.max(0, Math.min(2.2, (window.scrollY / maxTrack) * 2.2));
    }
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    updateScrollTarget();

    // Precompute semi-transparent hexagonal honeycomb cells (axial coords q, r)
    const hexCells = [];
    const HEX_RINGS = 4;
    for (let q = -HEX_RINGS; q <= HEX_RINGS; q++) {
      for (let r = -HEX_RINGS; r <= HEX_RINGS; r++) {
        if (Math.abs(q + r) <= HEX_RINGS) {
          hexCells.push({
            q,
            r,
            nx: Math.sqrt(3) * q + (Math.sqrt(3) / 2) * r,
            ny: 1.5 * r,
            distNorm: Math.hypot(Math.sqrt(3) * q + (Math.sqrt(3) / 2) * r, 1.5 * r) / (HEX_RINGS * 1.65),
            phase: (q * 0.7 + r * 1.1)
          });
        }
      }
    }

    // 220 luminous pollen particles that weave through the honeycomb vectors
    const COUNT = 220;
    const particles = [];

    for (let i = 0; i < COUNT; i++) {
      const theta0 = Math.random() * Math.PI * 2;
      const rad0 = 0.20 + Math.random() * 0.42;
      const s0 = {
        x: Math.cos(theta0) * rad0 * 1.15,
        y: Math.sin(theta0) * rad0 * 0.68,
        z: (Math.random() - 0.5) * 0.65
      };

      // Station 1: Intertwined with the honeycomb vertices & golden spiral
      const cell = hexCells[i % hexCells.length];
      const vAng = (Math.PI / 3) * (i % 6) + Math.PI / 6;
      const s1 = {
        x: cell.nx * 0.088 + Math.cos(vAng) * 0.048 + (Math.random() - 0.5) * 0.03,
        y: cell.ny * 0.088 + Math.sin(vAng) * 0.048 + (Math.random() - 0.5) * 0.03,
        z: Math.sin(cell.phase) * 0.22
      };

      const isSignal = i % 9 === 0;
      const isViolet = i % 19 === 0;
      particles.push({
        s0, s1,
        size: 1.0 + Math.random() * 2.0,
        phase: Math.random() * Math.PI * 2,
        speed: 0.45 + Math.random() * 1.05,
        color: isSignal ? "#6cf3a3" : isViolet ? "#c9a8ff" : (i % 2 === 0 ? "#ffd97d" : "#f5a623")
      });
    }

    const startTime = performance.now();
    function lerp(a, b, t) { return a + (b - a) * t; }
    function smoothstep(e0, e1, x) {
      const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    }

    function drawLuminousHoneycomb(time, mx, my, scrollNorm, burst) {
      // Visible softly in Hero (0.48), blooms brightly in Dobra 2 (1.0), fades behind Paper Cards
      const hiveStrength = (0.48 + 0.52 * smoothstep(0.15, 0.9, scrollNorm)) * (1 - burst * 0.82);
      if (hiveStrength <= 0.01) return;

      const minDim = Math.min(W, H);
      const cellRadius = minDim * (0.068 + 0.012 * smoothstep(0.15, 0.9, scrollNorm));
      const cx = W * 0.5 - mx * W * 0.022;
      const cy = H * 0.45 - my * H * 0.018;
      const mpx = (mx * 0.5 + 0.5) * W;
      const mpy = (my * 0.5 + 0.5) * H;

      // Traveling luminous wave across the hive vectors
      const wavePos = ((time * 0.36) % 1.4) - 0.2;

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      for (let i = 0; i < hexCells.length; i++) {
        const c = hexCells[i];
        const hx = cx + c.nx * cellRadius * 1.04;
        const hy = cy + c.ny * cellRadius * 1.04;

        // Radial vignette fade toward outer edges of the hive
        const radialFade = Math.max(0, 1 - c.distNorm * 0.95);
        if (radialFade <= 0.02) continue;

        // Luminous traveling ring pulse + mouse proximity illumination
        const ringPulse = Math.exp(-Math.pow((c.distNorm - wavePos) / 0.16, 2));
        const mouseDist = Math.hypot(hx - mpx, hy - mpy);
        const mouseGlow = Math.exp(-mouseDist / (minDim * 0.22));
        const shimmer = 0.5 + 0.5 * Math.sin(time * 1.9 + c.phase);

        const edgeAlpha = (0.085 + ringPulse * 0.30 + mouseGlow * 0.34 + shimmer * 0.05) * radialFade * hiveStrength;
        const fillAlpha = (0.012 + ringPulse * 0.055 + mouseGlow * 0.075) * radialFade * hiveStrength;

        // Draw semi-transparent hexagon cell
        ctx.beginPath();
        const rDraw = cellRadius * 0.55;
        for (let k = 0; k < 6; k++) {
          const ang = (Math.PI / 3) * k + Math.PI / 6;
          const vx = hx + Math.cos(ang) * rDraw;
          const vy = hy + Math.sin(ang) * rDraw;
          if (k === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
        ctx.closePath();

        // Translucent warm amber fill
        ctx.fillStyle = `rgba(245, 185, 66, ${fillAlpha.toFixed(4)})`;
        ctx.fill();

        // Illuminated vector outline (gold with subtle Signal-mint pulse on peaks)
        const useSignal = (ringPulse > 0.55 || mouseGlow > 0.55) && (i % 3 === 0);
        ctx.strokeStyle = useSignal
          ? `rgba(108, 243, 163, ${(edgeAlpha * 0.95).toFixed(4)})`
          : `rgba(255, 217, 125, ${edgeAlpha.toFixed(4)})`;
        ctx.lineWidth = (0.85 + ringPulse * 0.85 + mouseGlow * 0.9) * dpr;
        ctx.stroke();

        // Illuminated glowing vector nodes at hexagon vertices (matching the bright particles!)
        if (ringPulse > 0.22 || mouseGlow > 0.22 || i % 2 === 0) {
          const nodeAlpha = Math.min(0.85, (0.18 + ringPulse * 0.65 + mouseGlow * 0.65) * radialFade * hiveStrength);
          ctx.fillStyle = useSignal
            ? `rgba(108, 243, 163, ${nodeAlpha.toFixed(4)})`
            : `rgba(255, 224, 140, ${nodeAlpha.toFixed(4)})`;
          for (let k = 0; k < 6; k += 2) {
            const ang = (Math.PI / 3) * k + Math.PI / 6;
            const vx = hx + Math.cos(ang) * rDraw;
            const vy = hy + Math.sin(ang) * rDraw;
            ctx.beginPath();
            ctx.arc(vx, vy, (1.2 + ringPulse * 1.4 + mouseGlow * 1.3) * dpr, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      ctx.restore();
    }

    function drawFallback2DBee(time, mx, my, scrollNorm) {
      const beeVis = 1 - smoothstep(0.10, 0.72, scrollNorm);
      if (beeVis <= 0.001 || !beeLoaded) return;
      const scaleBase = W < H ? 0.78 : 0.60;
      const imgW = beeImg.naturalWidth || 1600;
      const imgH = beeImg.naturalHeight || 900;
      const imgAspect = imgW / imgH;
      let drawW = W * scaleBase;
      let drawH = drawW / imgAspect;
      if (drawH > H * 0.64) { drawH = H * 0.64; drawW = drawH * imgAspect; }

      const hoverX = Math.sin(time * 1.15) * W * 0.0055 - mx * W * 0.018;
      const hoverY = Math.cos(time * 1.45) * H * 0.008 - my * H * 0.012 - scrollNorm * H * 0.14;
      const breath = 1 + Math.sin(time * 3.4) * 0.012;
      const tilt = mx * 0.038 + Math.sin(time * 0.85) * 0.012;

      ctx.save();
      ctx.globalAlpha = beeVis;
      ctx.globalCompositeOperation = "screen";
      ctx.translate(W * 0.51 + hoverX, H * 0.43 + hoverY);
      ctx.rotate(tilt);
      ctx.scale(breath * (1 + scrollNorm * 0.18), (1 / breath) * (1 + scrollNorm * 0.18));

      // Draw bee body (with subtle dim on static wings)
      ctx.drawImage(beeImg, -drawW * 0.5, -drawH * 0.5, drawW, drawH);

      // Overlay 3 rapidly flapping translucent wing strokes around thorax hinge (works even on file://!)
      const pivotX = -drawW * 0.5 + drawW * 0.475;
      const pivotY = -drawH * 0.5 + drawH * 0.405;
      const sx = imgW * 0.45;
      const sy = imgH * 0.06;
      const sw = imgW * 0.36;
      const sh = imgH * 0.36;
      const dw = drawW * 0.36;
      const dh = drawH * 0.36;

      for (let k = -1; k <= 1; k++) {
        const ang = Math.sin(time * 44.0 + k * 0.7) * 0.34;
        ctx.save();
        ctx.translate(pivotX, pivotY);
        ctx.rotate(ang);
        ctx.globalAlpha = beeVis * (k === 0 ? 0.62 : 0.28);
        ctx.drawImage(beeImg, sx, sy, sw, sh, -drawW * 0.025, -dh * 0.94, dw, dh);
        ctx.restore();
      }

      ctx.restore();
    }

    function frame(now) {
      const time = (now - startTime) * 0.001;
      mouse.x += (mouse.tx - mouse.x) * 0.09;
      mouse.y += (mouse.ty - mouse.y) * 0.09;
      smoothScroll += (targetScroll - smoothScroll) * 0.14;

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, W, H);

      const cx = W * 0.5 - mouse.x * W * 0.025;
      const cy = H * 0.44 - mouse.y * H * 0.02;
      const glowR = Math.min(W, H) * (0.48 + 0.035 * Math.sin(time * 1.2));

      const atmo = ctx.createRadialGradient(cx, cy, glowR * 0.05, cx, cy, glowR);
      atmo.addColorStop(0, "rgba(245, 185, 66, 0.18)");
      atmo.addColorStop(0.45, "rgba(184, 107, 17, 0.08)");
      atmo.addColorStop(0.78, "rgba(88, 46, 255, 0.06)");
      atmo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = atmo;
      ctx.fillRect(0, 0, W, H);

      const t01 = smoothstep(0.15, 0.92, smoothScroll);
      const burst = smoothstep(1.45, 2.15, smoothScroll);

      // 1. Draw semi-transparent illuminated honeycomb vectors (interwoven with particles)
      drawLuminousHoneycomb(time, mouse.x, mouse.y, smoothScroll, burst);

      // 2. Draw elevated living honeybee in Hero
      if (smoothScroll < 0.78) {
        if (glBee) {
          glBee.render(W, H, time, mouse.x, mouse.y, smoothScroll);
          ctx.globalCompositeOperation = "lighter";
          ctx.drawImage(glBee.canvas, 0, 0, W, H);
        } else {
          drawFallback2DBee(time, mouse.x, mouse.y, smoothScroll);
        }
      }

      // 3. Draw luminous pollen particles weaving through the honeycomb
      const minDim = Math.min(W, H);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < COUNT; i++) {
        const p = particles[i];
        let x = lerp(p.s0.x, p.s1.x, t01);
        let y = lerp(p.s0.y, p.s1.y, t01);
        let z = lerp(p.s0.z, p.s1.z, t01);

        const driftAngle = time * (0.12 + t01 * 0.06) + p.phase * 0.12;
        const rx = x * Math.cos(driftAngle) - z * Math.sin(driftAngle);
        const rz = x * Math.sin(driftAngle) + z * Math.cos(driftAngle);
        x = lerp(rx, p.s1.x + Math.sin(time * 0.7 + p.phase) * 0.015, t01 * 0.75);
        z = rz;
        y += Math.sin(time * p.speed + p.phase) * 0.014;

        if (burst > 0.001) {
          const factor = 1 + burst * 1.5;
          x *= factor;
          y *= factor;
        }

        const persp = 1.45 / (1.45 - z * 0.5);
        let sx = W * 0.5 + x * minDim * 0.85 * persp - mouse.x * W * 0.025 * persp;
        let sy = H * 0.45 + y * minDim * 0.85 * persp - mouse.y * H * 0.02 * persp;

        const mpx = (mouse.x * 0.5 + 0.5) * W;
        const mpy = (mouse.y * 0.5 + 0.5) * H;
        const dx = sx - mpx;
        const dy = sy - mpy;
        const dist = Math.hypot(dx, dy);
        const repR = minDim * 0.17;
        if (dist < repR && dist > 1) {
          const push = (1 - dist / repR) * minDim * 0.03;
          sx += (dx / dist) * push;
          sy += (dy / dist) * push;
        }

        const twinkle = 0.45 + 0.55 * Math.sin(time * 2.4 * p.speed + p.phase);
        const alpha = twinkle * (1 - burst * 0.65) * (0.34 + 0.52 * Math.max(0, persp - 0.5));
        const rad = p.size * dpr * persp * (0.78 + 0.22 * twinkle);

        ctx.globalAlpha = Math.max(0.02, Math.min(0.92, alpha));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(sx, sy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------------
     04. MAGNETIC TACTILE BUTTON PHYSICS
     ------------------------------------------------------------------------ */
  function initMagneticButtons() {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.querySelectorAll("[data-magnetic]").forEach((el) => {
      const strength = parseFloat(el.getAttribute("data-magnetic")) || 0.32;
      const inner = el.querySelector(".mag-inner");

      el.addEventListener("pointerenter", () => {
        el.style.transition = "transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)";
        if (inner) inner.style.transition = "transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)";
      });

      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        const dx = (relX - rect.width * 0.5) * strength;
        const dy = (relY - rect.height * 0.5) * strength;

        el.style.setProperty("--mx", `${relX.toFixed(1)}px`);
        el.style.setProperty("--my", `${relY.toFixed(1)}px`);
        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(1.025)`;

        if (inner) {
          inner.style.transform = `translate3d(${(dx * 0.35).toFixed(2)}px, ${(dy * 0.35).toFixed(2)}px, 0)`;
        }
      });

      el.addEventListener("pointerdown", () => {
        el.style.transition = "transform 0.1s ease-out";
        el.style.transform = "translate3d(0, 1px, 0) scale(0.96)";
      });

      el.addEventListener("pointerleave", () => {
        el.style.transition = "transform 0.55s cubic-bezier(0.22, 1.4, 0.36, 1)";
        el.style.transform = "translate3d(0, 0, 0) scale(1)";
        if (inner) {
          inner.style.transition = "transform 0.55s cubic-bezier(0.22, 1.4, 0.36, 1)";
          inner.style.transform = "translate3d(0, 0, 0)";
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     05. VESPER UI INTERACTIONS
     ------------------------------------------------------------------------ */
  function splitDisplayChars() {
    document.querySelectorAll("[data-split-chars]").forEach((el) => {
      const text = el.textContent.trim();
      el.setAttribute("aria-label", text);
      el.innerHTML = "";
      let idx = 0;
      text.split(" ").forEach((word, wIdx, arr) => {
        const wSpan = document.createElement("span");
        wSpan.style.display = "inline-block";
        wSpan.style.whiteSpace = "nowrap";
        for (const ch of word) {
          const cSpan = document.createElement("span");
          cSpan.className = "v-reveal-char";
          cSpan.textContent = ch;
          cSpan.style.transitionDelay = (idx * 14) + "ms";
          wSpan.appendChild(cSpan);
          idx++;
        }
        el.appendChild(wSpan);
        if (wIdx < arr.length - 1) el.appendChild(document.createTextNode(" "));
      });
    });
  }

  function initScrollScenes() {
    const layers = Array.from(document.querySelectorAll(".scene-layer"));
    const tracks = Array.from(document.querySelectorAll(".scroll-track"));
    if (!layers.length || !tracks.length) return;

    let currentIdx = -1;

    function syncScene() {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const t0End = tracks[0].offsetTop + tracks[0].offsetHeight - vh * 0.42;
      const t1End = tracks[1].offsetTop + tracks[1].offsetHeight - vh * 0.58;

      let active = -1;
      if (y < t0End) active = 0;
      else if (y < t1End) active = 1;
      else active = -1;

      if (active !== currentIdx) {
        currentIdx = active;
        layers.forEach((layer, idx) => {
          const isOn = idx === active;
          layer.classList.toggle("is-active", isOn);
          if (isOn) requestAnimationFrame(() => layer.classList.add("is-revealed"));
          else layer.classList.remove("is-revealed");
        });
      }
    }

    window.addEventListener("scroll", syncScene, { passive: true });
    window.addEventListener("resize", syncScene, { passive: true });
    return syncScene;
  }

  function initPaperCards() {
    const cards = document.querySelectorAll(".vesper-paper-card");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-inview");
        });
      },
      { threshold: 0.08 }
    );
    cards.forEach((c) => io.observe(c));
  }

  function initShowcaseTabs() {
    const tabs = document.querySelectorAll("[data-showcase-tab]");
    const imgs = document.querySelectorAll("[data-showcase-img]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-showcase-tab");
        tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
        imgs.forEach((img) => {
          img.classList.toggle("is-active", img.getAttribute("data-showcase-img") === key);
        });
      });
    });
  }

  function initFAQ() {
    const buttons = document.querySelectorAll(".closing-faq__btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        buttons.forEach((other) => {
          other.setAttribute("aria-expanded", "false");
          const p = document.getElementById(other.getAttribute("aria-controls"));
          if (p) p.classList.remove("is-open");
        });
        if (!expanded) {
          btn.setAttribute("aria-expanded", "true");
          const p = document.getElementById(btn.getAttribute("aria-controls"));
          if (p) p.classList.add("is-open");
        }
      });
    });
  }

  function initMobileNav() {
    const burger = document.getElementById("vesper-burger");
    const sheet = document.getElementById("mobile-nav");
    if (!burger || !sheet) return;
    function setOpen(open) {
      burger.setAttribute("aria-expanded", String(open));
      sheet.classList.toggle("is-open", open);
    }
    burger.addEventListener("click", () => setOpen(burger.getAttribute("aria-expanded") !== "true"));
    sheet.querySelectorAll("a").forEach((l) => l.addEventListener("click", () => setOpen(false)));
  }

  function initOrderForm() {
    const form = document.getElementById("vesper-contact-form");
    const feedback = document.getElementById("vesper-form-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.elements["name"].value.trim();
      const qty = form.elements["qty"].value;
      if (!name) {
        feedback.textContent = "[ POR FAVOR ESCRIBE TU NOMBRE PARA PREPARAR TU PEDIDO ]";
        return;
      }
      const msg = encodeURIComponent(
        `¡Hola Miel La Promesa! Soy ${name} y quiero pedir: ${qty} (Frasco 550 g — Finca Sabaneta, Ovejas, Sucre).`
      );
      feedback.textContent = `[ LISTO ${name.toUpperCase()} — ABRIENDO WHATSAPP DIRECTO DE FINCA SABANETA ]`;
      window.open(`https://wa.me/${WHATSAPP_MAIN}?text=${msg}`, "_blank", "noopener");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    splitDisplayChars();
    initLivingStage();
    initMagneticButtons();
    const syncScene = initScrollScenes();
    initPaperCards();
    initShowcaseTabs();
    initFAQ();
    initMobileNav();
    initOrderForm();

    initLoader(() => {
      if (syncScene) syncScene();
      const hero = document.getElementById("scene-hero");
      if (hero && window.scrollY < window.innerHeight * 0.65) {
        hero.classList.add("is-active");
        requestAnimationFrame(() => hero.classList.add("is-revealed"));
      }
    });
  });
})();
