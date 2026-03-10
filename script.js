let basis = 10;

const validChars = {
  10: /^[0-9]+$/,
  2:  /^[01]+$/,
  8:  /^[0-7]+$/,
  16: /^[0-9a-fA-F]+$/
};

const boxMap = { dec: 10, bin: 2, oct: 8, hex: 16 };

function setTab(el) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  basis = parseInt(el.dataset.basis);
  document.getElementById('inp').value = '';
  document.getElementById('err').textContent = '';
  resetResults();
  highlightBasis();
  document.getElementById('inp').focus();
}

function highlightBasis() {
  Object.entries(boxMap).forEach(([key, b]) => {
    document.getElementById('box-' + key)
      .classList.toggle('active-basis', b === basis);
  });
}

function resetResults() {
  ['dec', 'bin', 'oct', 'hex'].forEach(k => {
    document.getElementById('v-' + k).textContent = '—';
  });
}

function konversi() {
  const raw = document.getElementById('inp').value.trim();
  const err = document.getElementById('err');
  err.textContent = '';

  if (!raw) { resetResults(); return; }

  if (!validChars[basis].test(raw)) {
    err.textContent = `⚠ Karakter tidak valid untuk basis ${basis}.`;
    resetResults();
    return;
  }

  const dec = parseInt(raw, basis);
  document.getElementById('v-dec').textContent = dec.toString(10);
  document.getElementById('v-bin').textContent = dec.toString(2);
  document.getElementById('v-oct').textContent = dec.toString(8);
  document.getElementById('v-hex').textContent = dec.toString(16).toUpperCase();
}

function salin(key) {
  const val = document.getElementById('v-' + key).textContent;
  if (val === '—') return;

  navigator.clipboard.writeText(val).then(() => {
    const tip = document.getElementById('tip');
    tip.classList.add('show');
    setTimeout(() => tip.classList.remove('show'), 1800);
  });
}

// Init
highlightBasis();
