// ===== KALKULATOR =====
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.button');

function appendChar(ch) {
    display.textContent += ch;
}

function clearDisplay() {
    display.textContent = '';
}

function backspace() {
    display.textContent = display.textContent.slice(0, -1);
}

function calculate() {
    const expr = display.textContent.trim();
    if (!expr) return;
    try {
        const result = Function('"use strict"; return (' + expr + ')')();
        display.textContent = String(result);
    } catch {
        display.textContent = 'Error';
        setTimeout(clearDisplay, 1000);
    }
}

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const txt = btn.textContent.trim();
        if (txt === 'C') clearDisplay();
        else if (txt === '←') backspace();
        else if (txt === '=') calculate();
        else appendChar(txt);
    });
});

// ===== SINUSOIDA =====
const canvas = document.getElementById('sinCanvas');
const ctx = canvas.getContext('2d');

function drawSin() {
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // osie
    ctx.strokeStyle = "#aaa";
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w / 2, h);
    ctx.stroke();

    // sin(x)
    ctx.strokeStyle = "blue";
    ctx.beginPath();

    for (let x = 0; x < w; x++) {
        const angle = (x - w / 2) * 0.04;
        const y = h / 2 - Math.sin(angle) * 80;

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }

    ctx.stroke();
}

drawSin();
