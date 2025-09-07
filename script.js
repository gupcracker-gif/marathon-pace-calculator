function populateSelect(id, max, unit) {
  const sel = document.getElementById(id);
  for (let i = 0; i <= max; i++) {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = String(i).padStart(2, '0') + unit;
    sel.appendChild(opt);
  }
}

function formatPace(minPerKm) {
  const m = Math.floor(minPerKm);
  const s = Math.round((minPerKm - m) * 60);
  return `${m}′${s < 10 ? '0':''}${s}″/km`;
}

document.addEventListener('DOMContentLoaded', () => {
  populateSelect('hour-select',   5,  '시');
  populateSelect('minute-select', 59, '분');
  populateSelect('second-select', 59, '초');
  // 거리 옵션
  const distSelect = document.getElementById('distance-select');
  ['5','10','21.0975','42.195'].forEach(v => {
    const o = document.createElement('option');
    o.value = v; o.textContent = v + ' km';
    distSelect.appendChild(o);
  });

  document.getElementById('pace-form').addEventListener('submit', e => {
    e.preventDefault();
    const h = +document.getElementById('hour-select').value;
    const m = +document.getElementById('minute-select').value;
    const s = +document.getElementById('second-select').value;
    const d = +document.getElementById('distance-select').value;
    const totalMin = h*60 + m + s/60;
    document.getElementById('result').textContent =
      '페이스: ' + formatPace(totalMin / d);
  });
});