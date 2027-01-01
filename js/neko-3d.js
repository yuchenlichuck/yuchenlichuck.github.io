// Reuse the flight map's local Three.js build, loaded only when Neko opens.
import '../flight-footprint/vendor/three.min.js';

export function createNeko(width, height, reduceMotion) {
  const T = window.THREE;
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setSize(width, height, false);
  renderer.outputEncoding = T.sRGBEncoding;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-width / 2, width / 2, height / 2, -height / 2, 1, 600);
  camera.position.set(0, 91, 300);
  camera.lookAt(0, 50, 0);

  function add(parent, object, x = 0, y = 0, z = 0) {
    object.position.set(x, y, z);
    parent.add(object);
    return object;
  }
  function group(parent, ...position) {
    return add(parent, new T.Group(), ...position);
  }
  function mesh(parent, geometry, material, ...position) {
    return add(parent, new T.Mesh(geometry, material), ...position);
  }
  const sphere = new T.SphereGeometry(1, 32, 22);
  const smallSphere = new T.SphereGeometry(1, 16, 12);
  function oval(parent, material, x, y, z, rx, ry = rx, rz = rx) {
    const obj = mesh(parent, rx > 10 ? sphere : smallSphere, material, x, y, z);
    obj.scale.set(rx, ry, rz);
    return obj;
  }
  function tube(parent, material, radius, points) {
    const path = new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)));
    return mesh(parent, new T.TubeGeometry(path, 18, radius, 8, false), material);
  }
  function ring(parent, material, y, radius, thickness, arc = Math.PI * 2) {
    const obj = mesh(parent, new T.TorusGeometry(radius, thickness, 8, 80, arc), material, 0, y, 0);
    obj.rotation.x = Math.PI / 2;
    return obj;
  }
  // r128 expects material colors in linear space when the output is sRGB.
  const linear = hex => new T.Color(hex).convertSRGBToLinear();
  const vinyl = (hex, shininess = 28) => new T.MeshPhongMaterial({ color: linear(hex), shininess });
  const luminous = hex => new T.MeshBasicMaterial({ color: linear(hex) });
  const cream = vinyl(0xfff6e9);
  const navy = vinyl(0x24324a, 45);
  const ink = vinyl(0x0e1428, 75);
  const pink = vinyl(0xff8299);
  const mint = luminous(0x54ffe3);
  const teal = vinyl(0x00bbaf);
  const gold = vinyl(0xffad26, 60);
  const white = luminous(0xffffff);
  const black = luminous(0x11182b);
  scene.add(new T.HemisphereLight(0xfffaff, 0x7991bf, 0.66));
  add(scene, new T.DirectionalLight(0xfff0dc, 0.81), -80, 120, 90);
  add(scene, new T.DirectionalLight(0x46ffe9, 1.12), 75, 35, -80);
  add(scene, new T.DirectionalLight(0x77aeff, 0.5), -40, 30, -70);

  // A shared glow sprite keeps the accents bright without a bloom render pass.
  const glowMap = document.createElement('canvas');
  glowMap.width = glowMap.height = 64;
  const brush = glowMap.getContext('2d');
  const falloff = brush.createRadialGradient(32, 32, 1, 32, 32, 32);
  falloff.addColorStop(0, '#4bffea');
  falloff.addColorStop(0.35, '#18eacf66');
  falloff.addColorStop(1, '#00deff00');
  brush.fillStyle = falloff;
  brush.fillRect(0, 0, 64, 64);
  const glow = new T.SpriteMaterial({
    map: new T.CanvasTexture(glowMap), blending: T.AdditiveBlending, depthWrite: false
  });

  // Named joints share the same transforms in the solid and point-cloud views.
  const cat = group(scene);
  const body = group(cat, 0, 24, 0);
  oval(body, cream, 0, 0, 0, 21, 22, 17);
  oval(body, navy, 0, 2, -6, 20, 19, 14);
  const collar = ring(body, teal, 11, 17.5, 2.6);
  collar.scale.y = 0.88;
  const bell = group(body, 0, 7, 18);
  oval(bell, gold, 0, 0, 0, 5.2);
  oval(bell, ink, 0, -1, 5, 1.05);
  ring(bell, gold, 0, 5, 0.45);
  const tail = group(body, 7, -13, -12);
  const tailArc = tube(tail, navy, 4.4, [[0, 0, 0], [19, 1, -8], [33, 13, -6], [35, 28, -3], [30, 35, 2]]);
  const tailTip = oval(tail, mint, 30, 35, 2, 4.6);
  add(tailTip, new T.Sprite(glow)).scale.setScalar(5);
  // Charging port on the back, visible when the visitor turns the model.
  const port = group(body, 0, 3, -19.5);
  oval(port, ink, 0, 0, 0, 8.5, 8.5, 2);
  const power = mesh(port, new T.TorusGeometry(5, 0.9, 8, 32, 5.1), mint, 0, 0, -1.9);
  power.rotation.z = 2.16;
  mesh(port, new T.BoxGeometry(1.8, 6, 1), mint, 0, 3.8, -2);

  const head = group(body, 0, 39, 0);
  oval(head, navy, 0, 1, -2, 32.5, 26, 25);
  oval(head, cream, 0, -1, 6, 31, 23, 23);
  const crown = oval(head, navy, 0, 18, 12, 13.5, 5.4, 10.5);
  crown.rotation.x = 0.35;
  const jewel = mesh(head, new T.OctahedronGeometry(4), mint, 0, 14, 24);
  jewel.scale.set(0.88, 1.25, 0.65);
  const antenna = group(head, 0, 24, 0);
  tube(antenna, navy, 1, [[0, 0, 0], [0, 7, 0], [0, 13, 0]]);
  oval(antenna, mint, 0, 13, 0, 3.5);
  const beacon = add(antenna, new T.Sprite(glow), 0, 13, 0);
  oval(antenna, white, -1, 14, 2.7, 0.95);
  oval(head, ink, 0, -4, 29, 2.4, 1.6, 1.4);
  const tongue = oval(head, pink, 0, -9, 28.1, 3, 3.6, 1.3);
  const gasp = oval(head, ink, 0, -9, 28, 2.8, 3.5, 1.5);

  // Rounded triangular ears have thickness so the silhouette survives a full turn.
  const outline = new T.Shape();
  outline.moveTo(-11, -4);
  outline.lineTo(5, 17);
  outline.quadraticCurveTo(7, 19, 8, 16);
  outline.lineTo(10, -5);
  outline.closePath();
  const earShape = new T.ExtrudeGeometry(outline, {
    depth: 5, bevelThickness: 2.5, bevelSize: 2.4, bevelSegments: 4
  });
  const inset = new T.ShapeGeometry(outline);
  const sides = [-1, 1].map(sign => {
    const foot = oval(cat, cream, sign * 12, 5, 6, 9.5, 6, 12);
    const arm = group(body, sign * 17, 5, 5);
    oval(arm, cream, 0, -5, 0, 6.4, 10, 6.5);
    const paw = group(arm, 0, -11, 2);
    oval(paw, cream, 0, 0, 0, 7.4, 7.5, 7.5);
    oval(paw, pink, 0, 0.6, 7, 3.3, 2.6, 0.9);
    for (let i = -1; i <= 1; i++) oval(paw, pink, i * 2.9, -4 + Math.abs(i), 6.2, 1.2);

    const ear = group(head, sign * 19, 15, -1);
    ear.scale.x = sign;
    mesh(ear, earShape, navy);
    mesh(ear, inset, pink, 1.5, 0.5, 7.6).scale.setScalar(0.68);
    const tip = group(ear, 7, 17, 2);
    oval(head, pink, sign * 19, -6, 23, 4.6, 2.2, 1.2).rotation.y = sign * 0.56;
    for (const j of [-1, 1]) {
      tube(head, navy, 0.58, [[sign * 22, -5 + j * 2, 21], [sign * 29, -5 + j * 3, 21], [sign * 36, -5 + j * 5, 20]]);
    }
    const smile = tube(head, ink, 0.85, [[0, -5, 29], [sign * 3, -7.5, 28.5], [sign * 6, -6, 28]]);
    const eye = group(head, sign * 12, 1, 26.4);
    eye.rotation.y = sign * 0.28;
    const open = group(eye);
    oval(open, ink, 0, 0, 0, 7.2, 8.2, 3);
    const iris = group(open);
    oval(iris, mint, 0, -0.8, 2.1, 5.4, 6.3, 1.3);
    oval(iris, black, 0, 0.5, 2.6, 4.9, 5.7, 1.7);
    oval(iris, white, -2, 3, 3.95, 1.9, 1.9, 0.6);
    oval(iris, white, 2.3, -2, 3.9, 0.94, 0.94, 0.4);
    const closed = tube(eye, ink, 1.25, [[-5.5, -1, 1], [0, 2.6, 2], [5.5, -1, 1]]);
    const star = group(eye, 0, 0, 4.5);
    for (const angle of [0, Math.PI / 2]) {
      const ray = mesh(star, new T.OctahedronGeometry(1), luminous(0xffcf4c));
      ray.scale.set(2.2, 6.1, 1);
      ray.rotation.z = angle;
    }
    return { sign, foot, arm, paw, ear, tip, smile, eye, open, iris, closed, star };
  });
  const glasses = group(head, 0, 1, 31);
  for (const sign of [-1, 1]) {
    oval(glasses, ink, sign * 12, 0, 0, 11, 8, 1.8);
    tube(glasses, mint, 0.85, [[sign * 12, -3, 2], [sign * 10, 0, 2], [sign * 8, 3, 2]]);
  }
  mesh(glasses, new T.BoxGeometry(44, 2.5, 2), navy, 0, 4, 0);

  // Share surface geometry with the scanner. Only the large shapes become dots.
  const shell = luminous(0x0a3344);
  const dots = new T.PointsMaterial({ color: 0x52ffdf, size: 1.05, sizeAttenuation: false });
  const scans = [];
  cat.traverse(obj => {
    if (obj.isMesh && (obj.geometry === sphere || obj.geometry === earShape || obj === tailArc)) {
      scans.push({ obj, material: obj.material, points: new T.Points(obj.geometry, dots) });
    }
  });
  for (const { obj, points } of scans) {
    obj.add(points);
    points.scale.setScalar(1.015);
    points.visible = false;
  }

  const platform = group(scene, 0, -1, 0);
  mesh(platform, new T.CylinderGeometry(48, 44, 4, 64), navy, 0, -2, 0);
  ring(platform, teal, 0, 47, 0.8);
  ring(platform, mint, 0.2, 38, 0.35);
  const dial = group(platform, 0, 0.6, 0);
  for (let i = 0; i < 3; i++) {
    ring(dial, mint, 0, 43, 0.8, 1.1).rotateZ(i * Math.PI * 2 / 3);
  }
  const shadow = oval(platform, luminous(0x101b2b), 0, 0.4, 3, 26, 0.5, 15);
  const motes = [];
  for (let i = 0; i < 53; i++) {
    motes.push(Math.cos(i * 2.4) * (44 + i % 24), (i * 37) % 109, Math.sin(i * 2.4) * 53);
  }
  const dust = add(scene, new T.Points(
    new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(motes, 3)),
    new T.PointsMaterial({ color: 0x61eadb, size: 0.8, sizeAttenuation: false, transparent: true, opacity: 0.54 })
  ));

  const joints = [head, body, tailTip, ...sides.flatMap(s => [s.tip, s.paw, s.foot])];
  const bones = [[0, 1], [1, 2], [0, 3], [1, 4], [1, 5], [0, 6], [1, 7], [1, 8]];
  function drawPose(ctx) {
    const positions = joints.map(joint => {
      const p = joint.getWorldPosition(new T.Vector3()).project(camera);
      return [(p.x + 1) * width / 2, (1 - p.y) * height / 2];
    });
    ctx.strokeStyle = '#80fff0';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (const [a, b] of bones) {
      ctx.moveTo(...positions[a]);
      ctx.lineTo(...positions[b]);
    }
    ctx.stroke();
    ctx.fillStyle = '#ffc458';
    for (const p of positions) {
      ctx.beginPath();
      ctx.arc(...p, 1.9, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  let lookX = 0, lookY = 0, scanning = false;
  function render(s, ctx, { now, dt, beat, hipSway, headBob, leftPawRaise, rightPawRaise }) {
    const t = reduceMotion && s.mode === 'idle' ? 0 : now / 1000;
    const turn = s.mode === 'spin' ? s.spinAngle : 0;
    const jump = -s.y * 0.68;
    if (!s.dragging && !reduceMotion && now - s.lastInteract > 1800) {
      s.yaw -= Math.atan2(Math.sin(s.yaw), Math.cos(s.yaw)) * Math.min(1, dt * 5);
    }
    lookX += (s.mouseX - lookX) * Math.min(1, dt * 7);
    lookY += (s.mouseY - lookY) * Math.min(1, dt * 7);
    cat.position.set(s.x + hipSway * 0.6, jump, 0);
    cat.rotation.set(0, s.yaw + turn - 0.16 + Math.sin(beat / 2) * 0.4, -s.rot, 'ZXY');
    cat.scale.set(1 + (s.scaleX - 1) * 0.64, 1 + (s.scaleY - 1) * 0.64, 1);
    head.position.y = 39 + Math.sin(t * 3) - headBob * 0.62;
    head.rotation.set(0.09 + lookY * 0.12, lookX * 0.22, Math.sin(t * 1.8) * 0.055 - s.rot * 0.5);
    tail.rotation.z = Math.sin(t * (beat ? 11 : 3.3)) * 0.19;
    antenna.rotation.z = Math.sin(t * 4.1) * 0.19;
    beacon.scale.setScalar(21 + Math.sin(t * 3) * 3);
    dial.rotation.y = t * 0.6 + turn;
    dust.rotation.y = t * 0.18 + turn * 0.45;
    shadow.scale.x = 26 - jump * 0.35;
    shadow.position.x = s.x;
    glasses.visible = s.expr === 'cool';
    tongue.visible = s.expr === 'blep';
    gasp.visible = s.expr === 'shock';
    for (const side of sides) {
      const { sign, arm, foot, ear, eye, iris, open, closed, star, smile } = side;
      const raise = sign < 0 ? leftPawRaise : rightPawRaise;
      arm.rotation.z = sign * (0.26 + raise * 1.92);
      arm.rotation.x = -0.6 + raise * 0.46;
      foot.position.y = 5 + Math.max(0, sign * Math.sin(beat)) * 6;
      ear.rotation.z = -sign * (s.earTwitch * 0.32 + Math.sin(beat) * 0.09);
      smile.visible = !gasp.visible;
      closed.visible = s.isBlinking || s.expr === 'sleepy' || s.expr === 'happy' || s.expr === 'squint';
      closed.rotation.z = s.expr === 'sleepy' ? Math.PI : s.expr === 'squint' ? sign * 0.35 : 0;
      open.visible = !closed.visible && !glasses.visible;
      eye.scale.setScalar(gasp.visible ? 1.18 : 1);
      iris.position.x = s.expr === 'cross' ? -sign * 2 : lookX * 1.15;
      iris.position.y = -lookY * 1.1;
      star.visible = open.visible && (s.expr === 'starry' || s.expr === 'dizzy');
      star.rotation.z = s.expr === 'dizzy' ? t * 8 : 0;
    }
    if (scanning !== s.aiView) {
      scanning = s.aiView;
      for (const { obj, points, material } of scans) {
        obj.material = s.aiView ? shell : material;
        points.visible = s.aiView;
      }
    }
    renderer.render(scene, camera);
    if (s.aiView) drawPose(ctx);
  }
  function resize(dpr) {
    if (renderer.getPixelRatio() !== dpr) renderer.setPixelRatio(dpr);
  }
  return { canvas, render, resize };
}
