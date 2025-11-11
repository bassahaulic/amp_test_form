// Utility functions
function fmtWatts(w) {
  if (!Number.isFinite(w)) return '—';
  if (w >= 1000) return (w / 1000).toFixed(2) + ' kW';
  return w.toFixed(0) + ' W';
}

function fmtPct(p) {
  if (!Number.isFinite(p)) return '—';
  return p.toFixed(2) + '%';
}

// Set default date to today
document.getElementById('test_date').valueAsDate = new Date();

// Update headers when frequency changes
document.getElementById('frequency').addEventListener('change', (e) => {
  const freq = e.target.value === '40' ? '40 Hz' : '1,000 Hz';
  document.getElementById('thdn_header').textContent = `THD+N (%) - ${freq}`;
  // Update voltage section headers
  document.querySelectorAll('.voltage-section-header').forEach(header => {
    const voltage = header.dataset.voltage;
    header.textContent = `${voltage}V - ${freq}`;
  });
});

// Dynamic voltage section management
const voltageSectionsContainer = document.getElementById('voltage-sections');
const voltageCheckboxes = document.querySelectorAll('.voltage-checkbox');

voltageCheckboxes.forEach(checkbox => {
  checkbox.addEventListener('change', () => {
    updateVoltageSections();
  });
});

function updateVoltageSections() {
  const selectedVoltages = Array.from(voltageCheckboxes)
    .filter(cb => cb.checked)
    .map(cb => cb.value)
    .sort((a, b) => parseFloat(a) - parseFloat(b));

  voltageSectionsContainer.innerHTML = '';

  selectedVoltages.forEach(voltage => {
    const freq = document.getElementById('frequency').value === '40' ? '40 Hz' : '1,000 Hz';
    const section = document.createElement('div');
    section.className = 'voltage-section';
    section.innerHTML = `
      <h3 class="voltage-section-header" data-voltage="${voltage}">Starting Voltage: ${voltage}V - ${freq}</h3>

      <div style="margin-bottom: 20px;">
        <h4 style="font-size: 14px; margin: 10px 0 5px 0; color: #555;">Power @ Clipping</h4>
        <table style="margin-bottom: 5px;">
          <tr>
            <th>Load</th><th>Watts</th><th>DC Data</th><th>DC Volts</th><th>DC Amps</th><th>Protected</th>
          </tr>
          <tr>
            <td style="font-weight: 500;">1Ω</td>
            <td><input type="number" data-type="clip-watts" data-voltage="${voltage}" data-load="1" step="1" placeholder="W"></td>
            <td style="padding: 5px;">
              <input type="checkbox" class="dc-enable-check" data-voltage="${voltage}" data-type="clip" data-load="1">
            </td>
            <td><input type="number" data-type="clip-dc-v" data-voltage="${voltage}" data-load="1" step="0.1" placeholder="V" disabled></td>
            <td><input type="number" data-type="clip-dc-a" data-voltage="${voltage}" data-load="1" step="0.1" placeholder="A" disabled></td>
            <td style="padding: 5px;">
              <input type="checkbox" class="protection-check" data-voltage="${voltage}" data-type="clip" data-load="1">
            </td>
          </tr>
          <tr>
            <td style="font-weight: 500;">2Ω</td>
            <td><input type="number" data-type="clip-watts" data-voltage="${voltage}" data-load="2" step="1" placeholder="W"></td>
            <td style="padding: 5px;">
              <input type="checkbox" class="dc-enable-check" data-voltage="${voltage}" data-type="clip" data-load="2">
            </td>
            <td><input type="number" data-type="clip-dc-v" data-voltage="${voltage}" data-load="2" step="0.1" placeholder="V" disabled></td>
            <td><input type="number" data-type="clip-dc-a" data-voltage="${voltage}" data-load="2" step="0.1" placeholder="A" disabled></td>
            <td style="padding: 5px;">
              <input type="checkbox" class="protection-check" data-voltage="${voltage}" data-type="clip" data-load="2">
            </td>
          </tr>
          <tr>
            <td style="font-weight: 500;">4Ω</td>
            <td><input type="number" data-type="clip-watts" data-voltage="${voltage}" data-load="4" step="1" placeholder="W"></td>
            <td style="padding: 5px;">
              <input type="checkbox" class="dc-enable-check" data-voltage="${voltage}" data-type="clip" data-load="4">
            </td>
            <td><input type="number" data-type="clip-dc-v" data-voltage="${voltage}" data-load="4" step="0.1" placeholder="V" disabled></td>
            <td><input type="number" data-type="clip-dc-a" data-voltage="${voltage}" data-load="4" step="0.1" placeholder="A" disabled></td>
            <td style="padding: 5px;">
              <input type="checkbox" class="protection-check" data-voltage="${voltage}" data-type="clip" data-load="4">
            </td>
          </tr>
        </table>
      </div>

      <div>
        <h4 style="font-size: 14px; margin: 10px 0 5px 0; color: #555;">Power @ 2% THD</h4>
        <table style="margin-bottom: 5px;">
          <tr>
            <th>Load</th><th>Watts</th><th>DC Data</th><th>DC Volts</th><th>DC Amps</th><th>Protected</th>
          </tr>
          <tr>
            <td style="font-weight: 500;">1Ω</td>
            <td><input type="number" data-type="thd-watts" data-voltage="${voltage}" data-load="1" step="1" placeholder="W"></td>
            <td style="padding: 5px;">
              <input type="checkbox" class="dc-enable-check" data-voltage="${voltage}" data-type="thd" data-load="1">
            </td>
            <td><input type="number" data-type="thd-dc-v" data-voltage="${voltage}" data-load="1" step="0.1" placeholder="V" disabled></td>
            <td><input type="number" data-type="thd-dc-a" data-voltage="${voltage}" data-load="1" step="0.1" placeholder="A" disabled></td>
            <td style="padding: 5px;">
              <input type="checkbox" class="protection-check" data-voltage="${voltage}" data-type="thd" data-load="1">
            </td>
          </tr>
          <tr>
            <td style="font-weight: 500;">2Ω</td>
            <td><input type="number" data-type="thd-watts" data-voltage="${voltage}" data-load="2" step="1" placeholder="W"></td>
            <td style="padding: 5px;">
              <input type="checkbox" class="dc-enable-check" data-voltage="${voltage}" data-type="thd" data-load="2">
            </td>
            <td><input type="number" data-type="thd-dc-v" data-voltage="${voltage}" data-load="2" step="0.1" placeholder="V" disabled></td>
            <td><input type="number" data-type="thd-dc-a" data-voltage="${voltage}" data-load="2" step="0.1" placeholder="A" disabled></td>
            <td style="padding: 5px;">
              <input type="checkbox" class="protection-check" data-voltage="${voltage}" data-type="thd" data-load="2">
            </td>
          </tr>
          <tr>
            <td style="font-weight: 500;">4Ω</td>
            <td><input type="number" data-type="thd-watts" data-voltage="${voltage}" data-load="4" step="1" placeholder="W"></td>
            <td style="padding: 5px;">
              <input type="checkbox" class="dc-enable-check" data-voltage="${voltage}" data-type="thd" data-load="4">
            </td>
            <td><input type="number" data-type="thd-dc-v" data-voltage="${voltage}" data-load="4" step="0.1" placeholder="V" disabled></td>
            <td><input type="number" data-type="thd-dc-a" data-voltage="${voltage}" data-load="4" step="0.1" placeholder="A" disabled></td>
            <td style="padding: 5px;">
              <input type="checkbox" class="protection-check" data-voltage="${voltage}" data-type="thd" data-load="4">
            </td>
          </tr>
        </table>
      </div>
    `;
    voltageSectionsContainer.appendChild(section);

    // Add event listeners for DC enable checkboxes
    ['clip', 'thd'].forEach(type => {
      ['1', '2', '4'].forEach(load => {
        const checkbox = section.querySelector(`input.dc-enable-check[data-voltage="${voltage}"][data-type="${type}"][data-load="${load}"]`);
        const dcVInput = section.querySelector(`input[data-type="${type}-dc-v"][data-voltage="${voltage}"][data-load="${load}"]`);
        const dcAInput = section.querySelector(`input[data-type="${type}-dc-a"][data-voltage="${voltage}"][data-load="${load}"]`);

        if (checkbox && dcVInput && dcAInput) {
          checkbox.addEventListener('change', (e) => {
            dcVInput.disabled = !e.target.checked;
            dcAInput.disabled = !e.target.checked;
            if (!e.target.checked) {
              dcVInput.value = '';
              dcAInput.value = '';
            }
          });
        }
      });
    });
  });
}

// Generate PDF Report
document.getElementById('generatePdfBtn').addEventListener('click', async () => {
  // Validate required fields
  const requiredFields = ['amp_name', 'model', 'test_date'];
  let isValid = true;

  for (const field of requiredFields) {
    const input = document.getElementById(field);
    if (!input.value.trim()) {
      input.style.borderColor = '#ff4444';
      isValid = false;
    } else {
      input.style.borderColor = '';
    }
  }

  if (!isValid) {
    alert('Please fill in all required fields (marked with *)');
    return;
  }

  // Collect form data
  const data = {
    amp_name: document.getElementById('amp_name').value,
    model: document.getElementById('model').value,
    test_date: document.getElementById('test_date').value,
    frequency: document.getElementById('frequency').value,
    thdn_5w: Number(document.getElementById('thdn_5w').value) || null,
    thdn_half: Number(document.getElementById('thdn_half').value) || null,
    notes: document.getElementById('notes').value,
    measurements: {
      clip: {},
      thd: {}
    },
    protectionEvents: {}
  };

  // Collect dynamic voltage data
  const selectedVoltages = Array.from(voltageCheckboxes)
    .filter(cb => cb.checked)
    .map(cb => cb.value);

  selectedVoltages.forEach(voltage => {
    data.measurements.clip[voltage] = {};
    data.measurements.thd[voltage] = {};
    data.protectionEvents[voltage] = {clip: {}, thd: {}};

    // Get measurements for each load
    ['1', '2', '4'].forEach(load => {
      // Clipping measurements
      const clipWatts = document.querySelector(`input[data-type="clip-watts"][data-voltage="${voltage}"][data-load="${load}"]`);
      const clipDcEnabled = document.querySelector(`input.dc-enable-check[data-voltage="${voltage}"][data-type="clip"][data-load="${load}"]`)?.checked;
      const clipDcV = document.querySelector(`input[data-type="clip-dc-v"][data-voltage="${voltage}"][data-load="${load}"]`);
      const clipDcA = document.querySelector(`input[data-type="clip-dc-a"][data-voltage="${voltage}"][data-load="${load}"]`);

      data.measurements.clip[voltage][load] = {
        watts: clipWatts ? Number(clipWatts.value) || null : null,
        dcVolts: (clipDcEnabled && clipDcV) ? Number(clipDcV.value) || null : null,
        dcAmps: (clipDcEnabled && clipDcA) ? Number(clipDcA.value) || null : null
      };

      // THD measurements
      const thdWatts = document.querySelector(`input[data-type="thd-watts"][data-voltage="${voltage}"][data-load="${load}"]`);
      const thdDcEnabled = document.querySelector(`input.dc-enable-check[data-voltage="${voltage}"][data-type="thd"][data-load="${load}"]`)?.checked;
      const thdDcV = document.querySelector(`input[data-type="thd-dc-v"][data-voltage="${voltage}"][data-load="${load}"]`);
      const thdDcA = document.querySelector(`input[data-type="thd-dc-a"][data-voltage="${voltage}"][data-load="${load}"]`);

      data.measurements.thd[voltage][load] = {
        watts: thdWatts ? Number(thdWatts.value) || null : null,
        dcVolts: (thdDcEnabled && thdDcV) ? Number(thdDcV.value) || null : null,
        dcAmps: (thdDcEnabled && thdDcA) ? Number(thdDcA.value) || null : null
      };

      // Check protection status
      const clipProtected = document.querySelector(`input.protection-check[data-voltage="${voltage}"][data-type="clip"][data-load="${load}"]`)?.checked;
      data.protectionEvents[voltage].clip[load] = clipProtected || false;

      const thdProtected = document.querySelector(`input.protection-check[data-voltage="${voltage}"][data-type="thd"][data-load="${load}"]`)?.checked;
      data.protectionEvents[voltage].thd[load] = thdProtected || false;
    });
  });

  // Get images as data URLs
  const thdnImg = document.getElementById('thdn_image').files?.[0];
  const thdnImg2 = document.getElementById('thdn_image2').files?.[0];
  const thermalImg = document.getElementById('thermal_image').files?.[0];

  if (thdnImg) {
    data.thdn_img_url = await fileToDataURL(thdnImg);
  }
  if (thdnImg2) {
    data.thdn_img2_url = await fileToDataURL(thdnImg2);
  }
  if (thermalImg) {
    data.thermal_img_url = await fileToDataURL(thermalImg);
  }

  // Populate report view
  populateReport(data);

  // Generate PDF
  const reportView = document.getElementById('reportView');
  reportView.style.display = 'block';

  // Wait for all images to load
  const images = reportView.querySelectorAll('img');
  await Promise.all(Array.from(images).map(img => {
    if (img.complete) return Promise.resolve();
    return new Promise(resolve => {
      img.onload = resolve;
      img.onerror = resolve; // Continue even if image fails
    });
  }));

  // Wait a moment for content to render
  await new Promise(resolve => setTimeout(resolve, 200));

  const opt = {
    margin: [10, 10, 10, 10],
    filename: `${data.amp_name.replace(/[^a-z0-9]+/gi, '_')}_test_report.pdf`,
    image: { type: 'jpeg', quality: 0.95 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      letterRendering: true
    },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
    enableLinks: false
  };

  try {
    await html2pdf().set(opt).from(reportView.querySelector('.report-container')).save();
    reportView.style.display = 'none';
  } catch (error) {
    console.error('PDF generation error:', error);
    alert('Error generating PDF. Please check console for details.');
    reportView.style.display = 'none';
  }
});

function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function populateReport(data) {
  // Basic info
  const freqText = data.frequency === '40' ? '40 Hz' : '1,000 Hz';
  document.getElementById('rep_amp_name').textContent = `${data.amp_name} - ${data.model}`;
  document.getElementById('rep_date').textContent = data.test_date;
  document.getElementById('rep_frequency').textContent = freqText;

  // Update report section headers with frequency
  document.getElementById('rep_clip_header').textContent = `Power Output @ Clipping (${freqText})`;
  document.getElementById('rep_thd_header').textContent = `Power Output @ 2% THD (${freqText})`;
  document.getElementById('rep_thdn_section_header').textContent = `THD+N Measurements (${freqText})`;
  document.getElementById('rep_thdn_5w_label').textContent = `THD+N at 5W, ${freqText}:`;
  document.getElementById('rep_thdn_half_label').textContent = `THD+N at ½ Rated Power, ${freqText}:`;

  // Extract watts from measurements for display
  const clipPowers = {};
  const thdPowers = {};

  Object.keys(data.measurements.clip).forEach(voltage => {
    clipPowers[voltage] = {};
    Object.keys(data.measurements.clip[voltage]).forEach(load => {
      const m = data.measurements.clip[voltage][load];
      clipPowers[voltage][load] = m.watts;
    });
  });

  Object.keys(data.measurements.thd).forEach(voltage => {
    thdPowers[voltage] = {};
    Object.keys(data.measurements.thd[voltage]).forEach(load => {
      const m = data.measurements.thd[voltage][load];
      thdPowers[voltage][load] = m.watts;
    });
  });

  const allClipValues = Object.values(clipPowers).flatMap(v => Object.values(v)).filter(Number.isFinite);
  const allThdValues = Object.values(thdPowers).flatMap(v => Object.values(v)).filter(Number.isFinite);
  const maxClip = allClipValues.length > 0 ? Math.max(...allClipValues) : null;
  const maxThd = allThdValues.length > 0 ? Math.max(...allThdValues) : null;

  document.getElementById('rep_max_clip').textContent = fmtWatts(maxClip);
  document.getElementById('rep_max_thd').textContent = fmtWatts(maxThd);
  document.getElementById('rep_thdn_5w').textContent = fmtPct(data.thdn_5w);

  // THD+N details
  document.getElementById('rep_thdn_5w_detail').textContent = fmtPct(data.thdn_5w);
  document.getElementById('rep_thdn_half_detail').textContent = fmtPct(data.thdn_half);

  // Power tables
  populateTable('rep_table_clip', clipPowers, data.protectionEvents);
  populateTable('rep_table_thd', thdPowers, data.protectionEvents);

  // Efficiency table - show if we have DC data
  populateEfficiencyTable(data, clipPowers, thdPowers);
  const hasEfficiencyData = Object.values(data.measurements.clip).some(v =>
    Object.values(v).some(m => Number.isFinite(m.dcVolts) && Number.isFinite(m.dcAmps))
  ) || Object.values(data.measurements.thd).some(v =>
    Object.values(v).some(m => Number.isFinite(m.dcVolts) && Number.isFinite(m.dcAmps))
  );
  document.getElementById('efficiency_section').style.display = hasEfficiencyData ? 'block' : 'none';

  // Images
  if (data.thdn_img_url) {
    document.getElementById('rep_thdn_img').src = data.thdn_img_url;
    document.getElementById('thdn_img_section').style.display = 'block';
  } else {
    document.getElementById('thdn_img_section').style.display = 'none';
  }

  if (data.thdn_img2_url) {
    document.getElementById('rep_thdn_img2').src = data.thdn_img2_url;
    document.getElementById('thdn_img2_section').style.display = 'block';
  } else {
    document.getElementById('thdn_img2_section').style.display = 'none';
  }

  if (data.thermal_img_url) {
    document.getElementById('rep_thermal_img').src = data.thermal_img_url;
    document.getElementById('thermal_img_section').style.display = 'block';
  } else {
    document.getElementById('thermal_img_section').style.display = 'none';
  }

  // Notes
  if (data.notes && data.notes.trim()) {
    document.getElementById('rep_notes').textContent = data.notes;
    document.getElementById('notes_section').style.display = 'block';
  } else {
    document.getElementById('notes_section').style.display = 'none';
  }
}

function populateTable(tbodyId, powerData, protectionEvents) {
  const tbody = document.getElementById(tbodyId);
  tbody.innerHTML = '';

  const voltages = Object.keys(powerData).sort((a, b) => parseFloat(a) - parseFloat(b));
  const loads = ['1', '2', '4'];
  const isClipTable = tbodyId === 'rep_table_clip';

  voltages.forEach(voltage => {
    const row = document.createElement('tr');

    // Voltage cell
    const voltCell = document.createElement('td');
    voltCell.textContent = voltage + ' V';
    row.appendChild(voltCell);

    // Load cells
    loads.forEach(load => {
      const cell = document.createElement('td');
      const watts = powerData[voltage]?.[load];
      const protectionData = isClipTable ? protectionEvents?.[voltage]?.clip : protectionEvents?.[voltage]?.thd;
      const isProtected = protectionData?.[load];

      cell.textContent = fmtWatts(Number(watts));

      if (isProtected) {
        cell.style.color = '#d9534f';
        cell.style.fontWeight = '600';
      }

      row.appendChild(cell);
    });

    tbody.appendChild(row);
  });
}

function populateEfficiencyTable(data, clipPowers, thdPowers) {
  const tbody = document.getElementById('efficiency_table');
  tbody.innerHTML = '';

  const voltages = Object.keys(data.measurements.clip).sort((a, b) => parseFloat(a) - parseFloat(b));
  const loads = ['1', '2', '4'];

  // Combine clipping and THD data
  const measurements = [];

  voltages.forEach(voltage => {
    loads.forEach(load => {
      // Clipping measurements
      const clipM = data.measurements.clip[voltage]?.[load];
      if (clipM && Number.isFinite(clipM.watts) && clipM.watts > 0 &&
          Number.isFinite(clipM.dcVolts) && Number.isFinite(clipM.dcAmps)) {
        measurements.push({
          startVoltage: parseFloat(voltage),
          load: load + 'Ω',
          type: 'Clipping',
          acOutput: clipM.watts,
          dcVolts: clipM.dcVolts,
          dcAmps: clipM.dcAmps
        });
      }

      // THD measurements
      const thdM = data.measurements.thd[voltage]?.[load];
      if (thdM && Number.isFinite(thdM.watts) && thdM.watts > 0 &&
          Number.isFinite(thdM.dcVolts) && Number.isFinite(thdM.dcAmps)) {
        measurements.push({
          startVoltage: parseFloat(voltage),
          load: load + 'Ω',
          type: '2% THD',
          acOutput: thdM.watts,
          dcVolts: thdM.dcVolts,
          dcAmps: thdM.dcAmps
        });
      }
    });
  });

  // Sort by voltage, then load, then type
  measurements.sort((a, b) => {
    if (a.startVoltage !== b.startVoltage) return a.startVoltage - b.startVoltage;
    const loadOrder = {'1Ω': 0, '2Ω': 1, '4Ω': 2};
    if (loadOrder[a.load] !== loadOrder[b.load]) return loadOrder[a.load] - loadOrder[b.load];
    return a.type === 'Clipping' ? -1 : 1;
  });

  measurements.forEach(m => {
    const dcInput = m.dcVolts * m.dcAmps;
    const efficiency = (m.acOutput / dcInput) * 100;

    const row = document.createElement('tr');

    const voltCell = document.createElement('td');
    voltCell.textContent = m.startVoltage.toFixed(1) + ' V';
    row.appendChild(voltCell);

    const loadCell = document.createElement('td');
    loadCell.textContent = m.load;
    row.appendChild(loadCell);

    const acCell = document.createElement('td');
    acCell.textContent = fmtWatts(m.acOutput);
    row.appendChild(acCell);

    const ampsCell = document.createElement('td');
    ampsCell.textContent = m.dcAmps.toFixed(1) + ' A';
    row.appendChild(ampsCell);

    const dcCell = document.createElement('td');
    dcCell.textContent = fmtWatts(dcInput);
    row.appendChild(dcCell);

    const effCell = document.createElement('td');
    effCell.textContent = efficiency.toFixed(1) + '%';
    effCell.style.fontWeight = '600';
    if (efficiency >= 75) {
      effCell.style.color = '#28a745';
    } else if (efficiency >= 60) {
      effCell.style.color = '#ffc107';
    } else {
      effCell.style.color = '#dc3545';
    }
    row.appendChild(effCell);

    tbody.appendChild(row);
  });
}
