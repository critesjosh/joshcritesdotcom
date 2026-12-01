(() => {
  const field = document.querySelector(".concept-field");
  const canvas = field?.querySelector(".concept-field-canvas");
  if (!field || !canvas) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  const nodes = [
    ["latent-field", .72, .18, "questions ideas"],
    ["hyperobject", .9, .12, "questions library"],
    ["language", .63, .39, "ideas library"],
    ["projection", .84, .34, "questions ideas"],
    ["transformation", .75, .53, "ideas work"],
    ["interpretation", .93, .49, "questions library"],
    ["shared-environment", .58, .64, "work now"],
    ["structure", .82, .68, "work ideas now"],
    ["convergence", .68, .81, "questions work"],
    ["divergence", .91, .77, "questions now"],
    ["variation", .55, .89, "work now"],
    ["selection", .78, .91, "work library"],
    ["context", .44, .75, "ideas now"],
    ["inquiry", .94, .91, "questions ideas library"],
  ].map((item) => ({
    id: item[0],
    x: item[1],
    y: item[2],
    lenses: item[3].split(" "),
    px: 0,
    py: 0,
    activity: 0,
  }));

  const connections = [
    [0, 1], [0, 2], [0, 3], [2, 3], [2, 4], [2, 6], [4, 5],
    [5, 12], [6, 7], [7, 8], [7, 9], [8, 11], [9, 10],
    [10, 11], [11, 12], [12, 13], [13, 9],
  ];
  const particles = Array.from({ length: 76 }, (_, index) => {
    const random = (offset) => {
      const value = Math.sin((index + 1) * (91.19 + offset)) * 43758.5453;
      return value - Math.floor(value);
    };
    return {
      x: random(0),
      y: random(7),
      depth: .18 + random(17) * .82,
      phase: random(29) * Math.PI * 2,
    };
  });
  const blobs = [
    { x: .68, y: .24, size: .34, color: [61, 92, 55], speed: .00011 },
    { x: .88, y: .52, size: .42, color: [133, 72, 45], speed: .00008 },
    { x: .58, y: .78, size: .38, color: [104, 104, 56], speed: .000095 },
    { x: .94, y: .84, size: .3, color: [171, 87, 42], speed: .00013 },
  ];
  const byId = new Map(nodes.map((node) => [node.id, node]));

  let width = 1;
  let height = 1;
  let lens = "";

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function targetFor(node) {
    const marginX = Math.min(90, width * .08);
    const marginY = Math.min(72, height * .08);
    let x = marginX + node.x * (width - marginX * 2);
    let y = marginY + node.y * (height - marginY * 2);

    if (lens) {
      if (node.lenses.includes(lens)) {
        x += (width * .73 - x) * .18;
        y += (height * .51 - y) * .18;
      } else {
        x += (x - width * .73) * .1;
        y += (y - height * .51) * .1;
      }
    }

    return {
      x: clamp(x, marginX, width - marginX),
      y: clamp(y, marginY, height - marginY),
    };
  }

  function highlighted(node) {
    return Boolean(lens && node.lenses.includes(lens));
  }

  // The field is drawn as a still frame; it changes only when a visitor
  // points at or focuses an Explore link.
  function draw() {
    context.clearRect(0, 0, width, height);
    const centerX = width * .75;
    const centerY = height * .5;
    const background = context.createRadialGradient(
      centerX, centerY, 12,
      centerX, centerY, Math.max(width, height) * .72,
    );
    background.addColorStop(0, "rgba(49,72,42,.18)");
    background.addColorStop(.48, "rgba(31,45,26,.1)");
    background.addColorStop(1, "rgba(24,32,21,0)");
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);

    context.save();
    context.globalCompositeOperation = "screen";
    blobs.forEach((blob) => {
      const x = width * blob.x;
      const y = height * blob.y;
      const radius = Math.max(width, height) * blob.size;
      const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
      const color = blob.color.join(",");
      gradient.addColorStop(0, "rgba(" + color + ",.2)");
      gradient.addColorStop(.42, "rgba(" + color + ",.09)");
      gradient.addColorStop(1, "rgba(" + color + ",0)");
      context.fillStyle = gradient;
      context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    });
    context.restore();

    particles.forEach((particle) => {
      const x = particle.x * width;
      const y = particle.y * height + Math.sin(particle.phase) * 5 * particle.depth;
      context.globalAlpha = .08 + particle.depth * .28;
      context.fillStyle = particle.depth > .72 ? "#fff2d2" : "#b8c28b";
      context.beginPath();
      context.arc(x, y, .35 + particle.depth * 1.15, 0, Math.PI * 2);
      context.fill();
    });
    context.globalAlpha = 1;

    nodes.forEach((node) => {
      const target = targetFor(node);
      node.px = target.x;
      node.py = target.y;
    });

    connections.forEach(([fromIndex, toIndex]) => {
      const from = nodes[fromIndex];
      const to = nodes[toIndex];
      const emphasis = highlighted(from) && highlighted(to);
      context.beginPath();
      context.moveTo(from.px, from.py);
      context.lineTo(to.px, to.py);
      context.strokeStyle = emphasis
        ? "rgba(255,166,74,.4)"
        : "rgba(255,242,210,.04)";
      context.lineWidth = emphasis ? 1.1 : .65;
      context.stroke();
    });

    nodes.forEach((node) => {
      const emphasis = highlighted(node);
      const radius = Math.max(1.4, 2 + node.activity * 3.2 + (emphasis ? 2 : 0));

      if (node.activity > .08 || emphasis) {
        const glow = context.createRadialGradient(node.px, node.py, 0, node.px, node.py, 48);
        glow.addColorStop(0, emphasis ? "rgba(255,166,74,.24)" : "rgba(199,183,102,.14)");
        glow.addColorStop(1, "rgba(255,166,74,0)");
        context.fillStyle = glow;
        context.beginPath();
        context.arc(node.px, node.py, 48, 0, Math.PI * 2);
        context.fill();
      }

      context.fillStyle = emphasis ? "#ffc267" : "rgba(255,242,210,.48)";
      context.beginPath();
      context.arc(node.px, node.py, radius, 0, Math.PI * 2);
      context.fill();
    });
  }

  function setLens(nextLens) {
    const next = nextLens || "";
    if (next === lens) return;
    lens = next;
    draw();
  }

  function resize() {
    const bounds = field.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, bounds.width);
    height = Math.max(1, bounds.height);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  }

  field.addEventListener("pointerleave", () => setLens(""));

  field.querySelectorAll("[data-lens]").forEach((link) => {
    link.addEventListener("pointerenter", () => setLens(link.dataset.lens));
    link.addEventListener("focus", () => setLens(link.dataset.lens));
    link.addEventListener("blur", () => setLens(""));
  });

  fetch(field.dataset.presenceUrl)
    .then((response) => {
      if (!response.ok) throw new Error("Presence snapshot unavailable");
      return response.json();
    })
    .then((snapshot) => {
      snapshot.signals?.forEach((signal) => {
        signal.concepts?.forEach((id) => {
          const node = byId.get(id);
          if (node) node.activity = Math.min(1, node.activity + signal.intensity * .45);
        });
      });
      draw();
    })
    .catch(() => field.classList.add("presence-unavailable"));

  window.addEventListener("resize", resize, { passive: true });
  resize();
})();
