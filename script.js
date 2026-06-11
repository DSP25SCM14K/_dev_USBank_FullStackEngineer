const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const rotatingPhrases = [
  "secure full-stack delivery",
  "React and TypeScript product surfaces",
  "Spring Boot and FastAPI services",
  "RAG pipelines with guardrails",
  "OAuth2, OIDC, JWT, and RBAC",
  "Azure Kubernetes delivery",
  "observable releases"
];

const debugLines = [
  "$ trace api.p95 --route /candidate-match",
  "p95 stable under target; cache hit rate improved",
  "$ replay rag-eval --dataset hiring-docs --guardrails on",
  "grounded answer rate up; hallucination cases isolated",
  "$ verify contract --openapi service-catalog.yaml",
  "frontend and backend schema drift: 0",
  "$ deploy aks --canary --metrics latency,error,cost",
  "release healthy; rollback window closed cleanly"
];

const projects = [
  {
    name: "AskMyStore - LangGraph Orchestration",
    category: "ai",
    summary: "Full-stack RAG application with React, orchestration, product-aware retrieval, and a deployed demo for grounded store Q&A.",
    source: "https://github.com/devthedevil/AskMyStore",
    demo: "https://askmystore.vercel.app/"
  },
  {
    name: "LangChain Chat with Search",
    category: "ai",
    summary: "Agentic chat workflow using LangChain patterns for search, tool use, and retrieval-oriented conversational behavior.",
    source: "https://github.com/devthedevil/LangChain-Chat-with-Search",
    demo: "https://github.com/devthedevil/LangChain-Chat-with-Search"
  },
  {
    name: "AgentFlow - LangChain Orchestration",
    category: "ai",
    summary: "OpenAI Agent SDK and LangChain orchestration project exploring tool-driven, multi-step AI workflows.",
    source: "https://github.com/devthedevil/openAI-Agent-SDK",
    demo: "https://github.com/devthedevil/openAI-Agent-SDK"
  },
  {
    name: "MCP",
    category: "ai",
    summary: "Model Context Protocol work focused on structured tool access, extensible resources, and AI runtime ergonomics.",
    source: "https://github.com/devthedevil/MCP",
    demo: "https://github.com/devthedevil/MCP"
  },
  {
    name: "TradeSentinel",
    category: "data",
    summary: "Trading intelligence application with market signal surfaces, production deployment, and a polished live experience.",
    source: "https://github.com/devthedevil/tradesentinel",
    demo: "https://tradesentinel.vercel.app/"
  },
  {
    name: "Real-time Stock Market Analysis Pipeline",
    category: "data",
    summary: "Streaming market analysis pipeline for real-time data processing, analytics-ready event movement, and operational insight.",
    source: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis",
    demo: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis"
  },
  {
    name: "Recommendation Systems Study",
    category: "data",
    summary: "Notebook-backed comparative research into movie recommendation approaches, published through IEEE.",
    source: "https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb",
    demo: "https://ieeexplore.ieee.org/document/10094480"
  },
  {
    name: "CME MDP 3.0 Multicast Feed Handler",
    category: "systems",
    summary: "Market-data feed handler focused on multicast packet flow, low-latency parsing, and exchange protocol handling.",
    source: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-",
    demo: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-"
  },
  {
    name: "EXPOS - Experimental Operating System",
    category: "systems",
    summary: "Operating system built from scratch with scheduler, memory management, system calls, and POSIX-style filesystem behavior.",
    source: "https://github.com/devthedevil/EXPOS",
    demo: "https://github.com/devthedevil/EXPOS"
  },
  {
    name: "Character Device Driver",
    category: "systems",
    summary: "Linux kernel-mode character device driver with ioctl interface, file-descriptor flow, and low-level I/O behavior.",
    source: "https://github.com/devthedevil/Character-Device-Driver",
    demo: "https://github.com/devthedevil/Character-Device-Driver"
  },
  {
    name: "16-Bit RISC Processor",
    category: "systems",
    summary: "Hardware lab implementation of a 16-bit RISC processor connecting architecture concepts with execution-path thinking.",
    source: "https://github.com/devthedevil/Hardware-lab",
    demo: "https://github.com/devthedevil/Hardware-lab"
  },
  {
    name: "STRANGERS",
    category: "apps",
    summary: "React application with a deployed Vercel demo, showing frontend delivery and product interaction patterns.",
    source: "https://github.com/devthedevil/Strangers",
    demo: "https://strangers-react.vercel.app/"
  },
  {
    name: "HireLoop",
    category: "apps",
    summary: "Hiring workflow project connecting product experience with recruiter and candidate loop design.",
    source: "https://github.com/devthedevil/hireloop",
    demo: "https://github.com/devthedevil/hireloop"
  },
  {
    name: "Pitch Perfect - iOS App",
    category: "apps",
    summary: "iOS app project focused on audio interaction, mobile app structure, and user-facing polish.",
    source: "https://github.com/devthedevil/Pitch_Perfect",
    demo: "https://github.com/devthedevil/Pitch_Perfect"
  },
  {
    name: "TicTacToe - Android App",
    category: "apps",
    summary: "Android game implementation with mobile UI state, interaction flow, and application fundamentals.",
    source: "https://github.com/devthedevil/TicTacToe-Game",
    demo: "https://github.com/devthedevil/TicTacToe-Game"
  },
  {
    name: "Voting App - Kubernetes",
    category: "cloud",
    summary: "Containerized voting application deployed through Kubernetes patterns, useful for service orchestration practice.",
    source: "https://github.com/devthedevil/Kubernetes-K8",
    demo: "https://github.com/devthedevil/Kubernetes-K8"
  }
];

function startTypewriter() {
  const target = document.getElementById("rotating-text");
  if (!target) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const phrase = rotatingPhrases[phraseIndex];
    target.textContent = phrase.slice(0, charIndex);

    if (!deleting && charIndex < phrase.length) {
      charIndex += 1;
      window.setTimeout(tick, prefersReducedMotion ? 120 : 42);
      return;
    }

    if (!deleting && charIndex === phrase.length) {
      deleting = true;
      window.setTimeout(tick, prefersReducedMotion ? 900 : 1300);
      return;
    }

    if (deleting && charIndex > 0) {
      charIndex -= 1;
      window.setTimeout(tick, prefersReducedMotion ? 80 : 24);
      return;
    }

    deleting = false;
    phraseIndex = (phraseIndex + 1) % rotatingPhrases.length;
    window.setTimeout(tick, 220);
  };

  tick();
}

function animateCounters() {
  const counters = [...document.querySelectorAll("[data-count]")];
  const seen = new WeakSet();

  const renderValue = (target, value) => {
    if (value === 8) return `${Math.round(target)}+`;
    if (value === 500) return `${Math.round(target)}K+`;
    if (value === 99.99) return `${target.toFixed(2)}%`;
    return `${Math.round(target)}%`;
  };

  const run = (counter) => {
    const finalValue = Number(counter.dataset.count);
    const duration = prefersReducedMotion ? 1 : 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = renderValue(finalValue * eased, finalValue);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || seen.has(entry.target)) return;
      seen.add(entry.target);
      run(entry.target);
    });
  }, { threshold: 0.45 });

  counters.forEach((counter) => observer.observe(counter));
}

function startRevealObserver() {
  const revealItems = [...document.querySelectorAll(".reveal")];
  if (prefersReducedMotion) {
    revealItems.forEach((item) => item.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
}

function startDebugFeed() {
  const feed = document.getElementById("debug-feed");
  if (!feed) return;

  let lineIndex = 0;
  let charIndex = 0;
  let buffer = "";

  const write = () => {
    const currentLine = debugLines[lineIndex];
    buffer = debugLines.slice(0, lineIndex).join("\n");
    const prefix = buffer ? `${buffer}\n` : "";
    feed.textContent = `${prefix}${currentLine.slice(0, charIndex)}`;

    if (charIndex < currentLine.length) {
      charIndex += 1;
      window.setTimeout(write, prefersReducedMotion ? 20 : 18);
      return;
    }

    lineIndex += 1;
    charIndex = 0;

    if (lineIndex >= debugLines.length) {
      window.setTimeout(() => {
        lineIndex = 0;
        buffer = "";
        feed.textContent = "";
        write();
      }, prefersReducedMotion ? 1600 : 2600);
      return;
    }

    window.setTimeout(write, prefersReducedMotion ? 160 : 420);
  };

  write();
}

function renderProjects(filter = "all") {
  const grid = document.getElementById("project-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const filtered = projects.filter((project) => filter === "all" || project.category === filter);

  filtered.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card reveal visible";

    const category = document.createElement("span");
    category.textContent = project.category;

    const title = document.createElement("h3");
    title.textContent = project.name;

    const summary = document.createElement("p");
    summary.textContent = project.summary;

    const links = document.createElement("div");
    links.className = "project-links";

    const demoLink = document.createElement("a");
    demoLink.href = project.demo;
    demoLink.target = "_blank";
    demoLink.rel = "noreferrer";
    demoLink.textContent = "Demo";

    const sourceLink = document.createElement("a");
    sourceLink.href = project.source;
    sourceLink.target = "_blank";
    sourceLink.rel = "noreferrer";
    sourceLink.textContent = "Source";

    links.append(demoLink, sourceLink);
    card.append(category, title, summary, links);
    grid.append(card);
  });
}

function wireFilters() {
  const buttons = [...document.querySelectorAll(".filter-button")];
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  });
}

function startMeshCanvas() {
  if (prefersReducedMotion) return;

  const canvas = document.getElementById("mesh-canvas");
  if (!canvas) return;
  const context = canvas.getContext("2d");
  const nodes = [];
  const nodeCount = 64;
  let width = 0;
  let height = 0;
  let ratio = 1;

  const reset = () => {
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    nodes.length = 0;
    for (let index = 0; index < nodeCount; index += 1) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: 1.1 + Math.random() * 2.3,
        hue: Math.random() > 0.72 ? "255, 211, 110" : "73, 245, 180"
      });
    }
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);

    for (const node of nodes) {
      node.x += node.vx;
      node.y += node.vy;
      if (node.x < -20) node.x = width + 20;
      if (node.x > width + 20) node.x = -20;
      if (node.y < -20) node.y = height + 20;
      if (node.y > height + 20) node.y = -20;
    }

    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance > 150) continue;
        const opacity = (1 - distance / 150) * 0.18;
        context.strokeStyle = `rgba(90, 200, 255, ${opacity})`;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
    }

    for (const node of nodes) {
      context.fillStyle = `rgba(${node.hue}, 0.7)`;
      context.beginPath();
      context.arc(node.x, node.y, node.r, 0, Math.PI * 2);
      context.fill();
    }

    requestAnimationFrame(draw);
  };

  reset();
  draw();
  window.addEventListener("resize", reset);
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  wireFilters();
  startTypewriter();
  animateCounters();
  startRevealObserver();
  startDebugFeed();
  startMeshCanvas();
});
