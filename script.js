let branchEditable = false;
let rateEditable = false;

const initialRows = [
  { desc: 'Chain - 1', gross: '24.62', stone: '', purity: '22', net: '23.0' },
  { desc: 'Bangle - 1', gross: '14.5', stone: '', purity: '22', net: '14.0' },
  { desc: 'Ring - 1', gross: '1.96', stone: '', purity: '20', net: '1.5' },
  { desc: 'Ring - 1', gross: '1.91', stone: '', purity: '20', net: '1.5' },
  { desc: 'Bracelet - 1', gross: '10.50', stone: '', purity: '18', net: '9.5' },
  { desc: 'Bracelet Stone - 1', gross: '8.5', stone: '3.000', purity: '18', net: '5.0' },
  { desc: '', gross: '', stone: '', purity: '', net: '' }
];

function toggleBranchEdit() {
  branchEditable = !branchEditable;
  const bName = document.getElementById('branchName');
  const bCode = document.getElementById('branchCode');
  const btn = document.getElementById('editBranchBtn');

  bName.readOnly = !branchEditable;
  bCode.readOnly = !branchEditable;
  btn.textContent = branchEditable ? 'Save Branch' : 'Edit Branch';

  document.getElementById('footerBranchName').value = bName.value;
  document.getElementById('footerBranchCode').value = bCode.value;
}

function toggleRateEdit() {
  rateEditable = !rateEditable;
  const r22 = document.getElementById('rate22');
  const r20 = document.getElementById('rate20');
  const r18 = document.getElementById('rate18');
  const btn = document.getElementById('editRateBtn');

  r22.readOnly = !rateEditable;
  r20.readOnly = !rateEditable;
  r18.readOnly = !rateEditable;
  btn.textContent = rateEditable ? 'Save Rate' : 'Edit Rate';
}

function addRow(data = { desc: '', gross: '', stone: '', purity: '', net: '' }) {
  const tbody = document.getElementById('tableBody');
  const tr = document.createElement('tr');

  tr.innerHTML = `
    <td class="sl-no"></td>
    <td>
      <div class="desc-wrapper">
        <input type="text" class="desc" list="ornamentList" value="${data.desc}" placeholder="Select / Type item" oninput="calculateAll()">
        <div class="row-btns no-print">
          <button class="btn-green" title="Increase Qty" onclick="adjustCount(this, 1)">+</button>
          <button class="btn-red" title="Decrease Qty" onclick="adjustCount(this, -1)">-</button>
          <button class="btn-dark" title="Delete Row" onclick="deleteRow(this)">🗑</button>
        </div>
      </div>
    </td>
    <td><input type="number" class="gross" value="${data.gross}" step="0.01" oninput="calculateAll()"></td>
    <td><input type="number" class="stone" value="${data.stone}" step="0.001" oninput="calculateAll()"></td>
    <td><input type="number" class="purity" value="${data.purity}" oninput="calculateAll()"></td>
    <td><input type="number" class="net" value="${data.net}" step="0.01" oninput="calculateAll()"></td>
    <td class="market-val"></td>
  `;

  tbody.appendChild(tr);
  updateSerialNumbers();
  calculateAll();
}

function adjustCount(btn, change) {
  const input = btn.closest('.desc-wrapper').querySelector('.desc');
  const text = input.value.trim();
  if (!text) return;

  const match = text.match(/^(.*?)\s*-\s*(\d+)$/);
  if (match) {
    const name = match[1];
    const count = Math.max(1, parseInt(match[2]) + change);
    input.value = `${name} - ${count}`;
  } else if (change > 0) {
    input.value = `${text} - 1`;
  }
  calculateAll();
}

function deleteRow(btn) {
  btn.closest('tr').remove();
  updateSerialNumbers();
  calculateAll();
}

function updateSerialNumbers() {
  const rows = document.querySelectorAll('#tableBody tr');
  rows.forEach((row, idx) => {
    row.querySelector('.sl-no').textContent = idx + 1;
  });
}

function calculateAll() {
  const rates = {
    '22': parseFloat(document.getElementById('rate22').value) || 0,
    '20': parseFloat(document.getElementById('rate20').value) || 0,
    '18': parseFloat(document.getElementById('rate18').value) || 0
  };

  let totalQty = 0;
  let totalGross = 0;
  let totalNet = 0;
  let totalValue = 0;

  const rows = document.querySelectorAll('#tableBody tr');
  rows.forEach(row => {
    const descText = row.querySelector('.desc').value.trim();
    const gross = parseFloat(row.querySelector('.gross').value) || 0;
    const purity = row.querySelector('.purity').value.trim();
    const net = parseFloat(row.querySelector('.net').value) || 0;
    const valCell = row.querySelector('.market-val');

    if (descText !== '') {
      const qtyMatch = descText.match(/-\s*(\d+)\s*$/);
      totalQty += qtyMatch ? parseInt(qtyMatch[1], 10) : 1;
    }

    if (net > 0 && rates[purity]) {
      const val = net * rates[purity];
      valCell.textContent = val.toFixed(2);
      totalValue += val;
    } else {
      valCell.textContent = '';
    }

    totalGross += gross;
    totalNet += net;
  });

  document.getElementById('totalQty').textContent = totalQty > 0 ? totalQty : '';
  document.getElementById('totalGross').textContent = totalGross > 0 ? totalGross.toFixed(3) : '';
  document.getElementById('totalStone').textContent = '';
  document.getElementById('totalNet').textContent = totalNet > 0 ? totalNet.toFixed(3) : '';
  document.getElementById('totalValue').textContent = totalValue > 0 ? totalValue.toFixed(2) : '';
}

function resetForm() {
  document.getElementById('ledgerNo').value = '';
  document.getElementById('accNo').value = '';
  document.getElementById('custName').value = '';
  document.getElementById('guardianName').value = '';
  document.getElementById('custAddress').value = '';
  document.getElementById('scrutinyDate').value = '';
  document.getElementById('footerDate').value = '';

  const tbody = document.getElementById('tableBody');
  tbody.innerHTML = '';
  for (let i = 0; i < 7; i++) {
    addRow();
  }
}


initialRows.forEach(row => addRow(row));
