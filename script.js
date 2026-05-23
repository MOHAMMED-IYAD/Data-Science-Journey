AOS.init({ duration: 1000 });

/* ===================== */
/* 🌌 STARS (FIXED & SAFE) */
/* ===================== */

const canvas = document.getElementById("hero-stars");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();

let stars = [];

for (let i = 0; i < 120; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5,
    d: Math.random() * 0.5,
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";

  for (let i = 0; i < stars.length; i++) {
    let s = stars[i];

    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();

    s.y += s.d;

    if (s.y > canvas.height) {
      s.y = 0;
      s.x = Math.random() * canvas.width;
    }
  }

  requestAnimationFrame(draw);
}

draw();

window.addEventListener("resize", resizeCanvas);

/* ===================== */
/* 💻 PLAYGROUND (FIXED - NO PYODIDE) */
/* ===================== */

function runPython() {
  let code = document.getElementById("codeArea").value;
  let output = document.getElementById("output");

  code = code.trim();

  try {
    /* ===================== */
    /* print() support */
    /* ===================== */
    if (code.startsWith("print(")) {
      let text = code
        .replace("print(", "")
        .replace(")", "")
        .replaceAll('"', "")
        .replaceAll("'", "");

      output.innerHTML = text;
      return;
    }

    /* ===================== */
    /* math support */
    /* ===================== */
    if (/^[0-9+\-*/ ().]+$/.test(code)) {
      output.innerHTML = eval(code);
      return;
    }

    /* ===================== */
    /* for loop (simple) */
    /* ===================== */
    if (code.includes("for") && code.includes("range")) {
      let match = code.match(/range\((\d+)\)/);

      if (match) {
        let n = parseInt(match[1]);
        let result = "";

        for (let i = 0; i < n; i++) {
          result += i + "\n";
        }

        output.innerHTML = `<pre>${result}</pre>`;
        return;
      }
    }

    /* ===================== */
    /* fallback */
    /* ===================== */
    output.innerHTML = `⚠️ Supported:
- print("text")
- math (2+2)
- for i in range(n)`;
  } catch (err) {
    output.innerHTML = "Error: " + err;
  }
}
