let activeBPSData = [
  { wilayah: "Kota Magelang", penduduk: 122150 },
  { wilayah: "Kota Salatiga", penduduk: 198971 },
  { wilayah: "Kota Tegal", penduduk: 282781 },
  { wilayah: "Kota Pekalongan", penduduk: 317524 },
  { wilayah: "Kota Surakarta", penduduk: 526870 },
  { wilayah: "Kab. Purworejo", penduduk: 788265 },
  { wilayah: "Kab. Temanggung", penduduk: 808446 },
  { wilayah: "Kab. Batang", penduduk: 828883 },
  { wilayah: "Kab. Rembang", penduduk: 660166 },
  { wilayah: "Kab. Kudus", penduduk: 874632 },
  { wilayah: "Kab. Wonosobo", penduduk: 911288 },
  { wilayah: "Kab. Karanganyar", penduduk: 955116 },
  { wilayah: "Kab. Sukoharjo", penduduk: 932680 },
  { wilayah: "Kab. Kendal", penduduk: 1052826 },
  { wilayah: "Kab. Purbalingga", penduduk: 1027333 },
  { wilayah: "Kab. Banjarnegara", penduduk: 1047226 },
  { wilayah: "Kab. Sragen", penduduk: 992243 },
  { wilayah: "Kab. Boyolali", penduduk: 1090129 },
  { wilayah: "Kab. Wonogiri", penduduk: 1057087 },
  { wilayah: "Kab. Pekalongan", penduduk: 1007384 },
  { wilayah: "Kab. Blora", penduduk: 901621 },
  { wilayah: "Kab. Demak", penduduk: 1240510 },
  { wilayah: "Kab. Jepara", penduduk: 1221086 },
  { wilayah: "Kab. Klaten", penduduk: 1284386 },
  { wilayah: "Kab. Kebumen", penduduk: 1397555 },
  { wilayah: "Kab. Pati", penduduk: 1359364 },
  { wilayah: "Kab. Pemalang", penduduk: 1523622 },
  { wilayah: "Kab. Grobogan", penduduk: 1492891 },
  { wilayah: "Kab. Tegal", penduduk: 1654836 },
  { wilayah: "Kota Semarang", penduduk: 1694743 },
  { wilayah: "Kab. Magelang", penduduk: 1330656 },
  { wilayah: "Kab. Banyumas", penduduk: 1828573 },
  { wilayah: "Kab. Cilacap", penduduk: 2007829 },
  { wilayah: "Kab. Brebes", penduduk: 2043077 },
  { wilayah: "Kab. Semarang", penduduk: 1080648 }
].sort((a, b) => a.penduduk - b.penduduk);

function renderPreview() {
  const top5 = activeBPSData.slice(0, 5)
    .map(d => `${d.wilayah} (${d.penduduk.toLocaleString("id-ID")})`)
    .join(" • ");
  document.getElementById("previewList").textContent = top5;
}
renderPreview();

document.getElementById("csvFileInput").addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (event) {
    const text = event.target.result;
    const lines = text.split(/\r?\n/).filter(line => line.trim() !== "");
    const parsed = [];
    const delimiter = lines[0].includes(";") ? ";" : ",";
    let totalCol = -1;

    for (let i = 0; i < lines.length; i++) {
      const cols = lines[i].split(new RegExp(`${delimiter}(?=(?:(?:[^"]*"){2})*[^"]*$`)).map(c => c.replace(/^"|"$/g, "").trim());
      if (cols.length < 2) continue;
      const t = cols.findIndex(v => /^total$/i.test(v));
      if (t !== -1) { totalCol = t; continue; }

      const nameCol = cols.findIndex(v => v.length > 2 && isNaN(Number(v.replace(/[.,]/g, ""))));
      if (nameCol === -1) continue;
      const regionName = cols[nameCol];
      const toNum = v => Number((v || "").replace(/[.,]/g, "") || NaN);
      const popValue = totalCol !== -1 ? toNum(cols[totalCol]) : toNum(cols.slice(nameCol + 1).find(v => toNum(v) > 100));

      if (regionName && !isNaN(popValue) && !/^(jumlah|total|indonesia|provinsi|kabupaten\/kota)/i.test(regionName)) {
        parsed.push({ wilayah: regionName, penduduk: popValue });
      }
    }

    const kabKota = parsed.filter(d => d.wilayah !== d.wilayah.toUpperCase());
    if (kabKota.length) parsed.splice(0, parsed.length, ...kabKota);

    if (parsed.length > 0) {
      parsed.sort((a, b) => a.penduduk - b.penduduk);
      activeBPSData = parsed;
      document.getElementById("datasetStatus").innerHTML =
        `<span>● Dataset Aktif: ${file.name} (${activeBPSData.length} wilayah)</span><span>SORTED: ASC</span>`;
      renderPreview();
    } else {
      alert("Format CSV tidak terbaca. Pastikan CSV memiliki kolom Nama Wilayah dan angka Jumlah Penduduk.");
    }
  };
  reader.readAsText(file);
});

document.getElementById("dataModeSelect").addEventListener("change", function () {
  document.getElementById("customSizeBox").style.display = this.value === "scaled" ? "block" : "none";
});

document.getElementById("caseSelect").addEventListener("change", function () {
  const isManual = this.value === "manual";
  document.getElementById("manualBox").style.display = isManual ? "block" : "none";
  document.getElementById("scenarioGrid").classList.toggle("single-col", !isManual);
});

function getDatasetForSize(n, useExact) {
  if (useExact) return activeBPSData;
  const dataset = [];
  let currentPop = activeBPSData[0].penduduk;
  for (let i = 0; i < n; i++) {
    const sample = activeBPSData[i % activeBPSData.length];
    currentPop += Math.floor(Math.random() * 50) + 15;
    dataset.push({ wilayah: `${sample.wilayah} (Data #${i + 1})`, penduduk: currentPop });
  }
  return dataset;
}

function binarySearchIterative(arr, target) {
  let low = 0, high = arr.length - 1, steps = 0;
  while (low <= high) {
    steps++;
    const mid = Math.floor((low + high) / 2);
    if (arr[mid].penduduk === target) return { index: mid, steps };
    else if (arr[mid].penduduk < target) low = mid + 1;
    else high = mid - 1;
  }
  return { index: -1, steps };
}

function binarySearchRecursive(arr, target, low = 0, high = arr.length - 1, steps = 0) {
  if (low > high) return { index: -1, steps };
  steps++;
  const mid = Math.floor((low + high) / 2);
  if (arr[mid].penduduk === target) return { index: mid, steps };
  else if (arr[mid].penduduk < target) return binarySearchRecursive(arr, target, mid + 1, high, steps);
  else return binarySearchRecursive(arr, target, low, mid - 1, steps);
}

function getTargetByScenario(dataset, scenario) {
  const n = dataset.length;
  if (scenario === "best") return dataset[Math.floor((n - 1) / 2)].penduduk;
  if (scenario === "average") return dataset[Math.floor(n * 0.25)].penduduk;
  if (scenario === "worst") return Number.MAX_SAFE_INTEGER;
  return Number(document.getElementById("manualTarget").value) || dataset[0].penduduk;
}

function warmUpBinarySearch() {
  const warmupArray = Array.from({ length: 300 }, (_, i) => ({
    wilayah: `Warm-up ${i}`,
    penduduk: i * 100
  }));

  const midTarget = warmupArray[149].penduduk;
  const missTarget = Number.MAX_SAFE_INTEGER;
  for (let i = 0; i < 50000; i++) {
    binarySearchIterative(warmupArray, midTarget);
    binarySearchIterative(warmupArray, missTarget);
    binarySearchRecursive(warmupArray, midTarget);
    binarySearchRecursive(warmupArray, missTarget);
  }
}

function measureExecutionTime(fn, runs = 500000, batches = 7) {
  const samples = [];
  let res;

  // Warm-up khusus untuk jalur fungsi yang sedang diukur.
  for (let i = 0; i < 100000; i++) {
    fn();
  }

  for (let batch = 0; batch < batches; batch++) {
    const start = performance.now();
    for (let i = 0; i < runs; i++) {
      res = fn();
    }
    const elapsed = performance.now() - start;
    samples.push((elapsed * 1000) / runs);
  }

  // Ambil median dari 7 batch agar bebas spike CPU.
  samples.sort((a, b) => a - b);
  const medianTime = samples[Math.floor(samples.length / 2)];
  return { avgTime: medianTime, medianTime, result: res };
}

const ctx = document.getElementById("runtimeChart").getContext("2d");
const runtimeChart = new Chart(ctx, {
  type: "line",
  data: {
    labels: [],
    datasets: [
      {
        label: "Iteratif (µs)",
        data: [],
        borderColor: "#0066ff",
        backgroundColor: "rgba(0, 102, 255, 0.12)",
        pointBackgroundColor: "#0066ff",
        pointBorderColor: "#141418",
        pointBorderWidth: 2,
        pointRadius: 5,
        borderWidth: 3,
        tension: 0,
        spanGaps: true
      },
      {
        label: "Rekursif (µs)",
        data: [],
        borderColor: "#ff2e63",
        backgroundColor: "rgba(255, 46, 99, 0.12)",
        pointBackgroundColor: "#ff2e63",
        pointBorderColor: "#141418",
        pointBorderWidth: 2,
        pointRadius: 5,
        borderWidth: 3,
        tension: 0,
        spanGaps: true
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    devicePixelRatio: Math.max(window.devicePixelRatio || 1, 2),
    layout: {
      padding: {
        top: 6,
        right: 8,
        bottom: 10,
        left: 4
      }
    },
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: {
        labels: {
          color: "#141418",
          font: { family: "'Inter', sans-serif", weight: "800", size: 12 },
          usePointStyle: true,
          pointStyle: "rectRounded"
        }
      }
    },
    scales: {
      x: {
        grid: { color: "#e4e4e7" },
        ticks: { color: "#141418", font: { family: "'JetBrains Mono', monospace", weight: "600", size: 11 } },
        title: { display: true, text: "Ukuran Masukan (n)", color: "#141418", font: { weight: "800", size: 12 } }
      },
      y: {
        beginAtZero: true,
        suggestedMax: 0.015,
        grid: { color: "#e4e4e7" },
        ticks: { color: "#141418", font: { family: "'JetBrains Mono', monospace", weight: "600", size: 11 } },
        title: { display: true, text: "Running Time Rata-Rata (µs)", color: "#141418", font: { weight: "800", size: 12 } }
      }
    }
  }
});

const history = [];
const emptyRow = document.getElementById("resultTableBody").innerHTML;

function updateChartAndTable(records) {
  const tbody = document.getElementById("resultTableBody");
  tbody.innerHTML = records.length ? "" : emptyRow;
  document.getElementById("recordCounter").textContent = `${records.length} BARIS`;

  const points = new Map();
  records.forEach(r => {
    const key = `${r.n}|${r.scenario}`;
    const p = points.get(key) || { n: r.n, scenario: r.scenario, iterTime: null, recTime: null };
    p.iterTime = r.iterTime ?? p.iterTime;
    p.recTime = r.recTime ?? p.recTime;
    points.set(key, p);
  });
  const sorted = [...points.values()].sort((a, b) => a.n - b.n);

  runtimeChart.data.labels = sorted.map(r => `n = ${r.n}`);
  runtimeChart.data.datasets[0].data = sorted.map(r => r.iterTime);
  runtimeChart.data.datasets[1].data = sorted.map(r => r.recTime);
  runtimeChart.update();

  records.forEach(r => {
    const iterClass = (r.iterTime !== null && r.recTime !== null && r.iterTime <= r.recTime) ? "cell-win-iter" : "";
    const recClass = (r.iterTime !== null && r.recTime !== null && r.recTime < r.iterTime) ? "cell-win-rec" : "";
    let badgeHtml = `<span class="win-badge win-none">—</span>`;
    if (r.iterTime !== null && r.recTime !== null) {
      badgeHtml = r.iterTime < r.recTime
        ? `<span class="win-badge win-iter">Iteratif</span>`
        : `<span class="win-badge win-rec">Rekursif</span>`;
    }
    tbody.innerHTML += `
      <tr>
        <td><b>${r.n.toLocaleString("id-ID")}</b></td>
        <td style="font-weight: 700;">${r.scenario}</td>
        <td>${r.steps}</td>
        <td class="col-iter ${iterClass}">${r.iterTime !== null ? r.iterTime.toFixed(4) : "—"}</td>
        <td class="col-rec ${recClass}">${r.recTime !== null ? r.recTime.toFixed(4) : "—"}</td>
        <td>${badgeHtml}</td>
      </tr>`;
  });

  updateLiveSummary();
}

function updateLiveSummary() {
  const box = document.getElementById("liveSummaryBox");
  if (!box) return;

  const valid = history.filter(r => r.iterTime !== null && r.recTime !== null);
  if (valid.length === 0) {
    box.classList.remove("show");
    box.innerHTML = "";
    return;
  }

  let iterWins = 0, recWins = 0, totalDiffPercent = 0;
  valid.forEach(r => {
    if (r.iterTime < r.recTime) {
      iterWins++;
      totalDiffPercent += ((r.recTime - r.iterTime) / r.recTime) * 100;
    } else if (r.recTime < r.iterTime) {
      recWins++;
      totalDiffPercent += ((r.iterTime - r.recTime) / r.iterTime) * 100;
    }
  });

  const total = valid.length;
  const avgDiff = (totalDiffPercent / total).toFixed(1);
  let winnerHtml = "";

  if (iterWins > recWins) {
    winnerHtml = `algoritma <strong class="iter">Iteratif</strong> unggul lebih cepat pada <strong>${iterWins}/${total}</strong> kasus dengan rata-rata selisih sekitar <strong>${avgDiff}%</strong> dibanding Rekursif.`;
  } else if (recWins > iterWins) {
    winnerHtml = `algoritma <strong class="rec">Rekursif</strong> unggul lebih cepat pada <strong>${recWins}/${total}</strong> kasus dengan rata-rata selisih sekitar <strong>${avgDiff}%</strong> dibanding Iteratif.`;
  } else {
    winnerHtml = `performa <strong class="iter">Iteratif</strong> dan <strong class="rec">Rekursif</strong> imbang pada <strong>${total}</strong> kasus pengujian yang dijalankan.`;
  }

  box.innerHTML = `<strong>Kesimpulan Otomatis:</strong> Dari ${total} skenario yang diuji, ${winnerHtml}`;
  box.classList.add("show");
}

function parseSizes() {
  const parts = document.getElementById("sizeInput").value.split(/[,;\s]+/).filter(Boolean);
  const sizes = parts.map(p => /^(\d+|\d{1,3}(\.\d{3})+)$/.test(p) ? Number(p.replace(/\./g, "")) : NaN);
  if (!sizes.length || !sizes.every(n => n >= 1 && n <= 500000)) return null;
  return [...new Set(sizes)].sort((a, b) => a - b);
}

function runTest() {
  const useExact = document.getElementById("dataModeSelect").value === "exact_bps";
  const method = document.getElementById("methodSelect").value;
  const scenario = document.getElementById("caseSelect").value;
  const sizes = useExact ? [activeBPSData.length] : parseSizes();
  if (!sizes) {
    alert("Isi n dengan angka 1 sampai 500.000, pisahkan dengan koma. Contoh: 10, 50, 120, 300");
    return;
  }

  warmUpBinarySearch();
  let detail = "", lastIter = "— µs", lastRec = "— µs", lastSteps = "—";
  let lastDataset = null, lastTarget = null;

  sizes.forEach(n => {
    const dataset = getDatasetForSize(n, useExact);
    const target = getTargetByScenario(dataset, scenario);

    // Jangan render DOM di tengah benchmark; simpan untuk ditampilkan di akhir.
    lastDataset = dataset;
    lastTarget = target;

    const iterData = method !== "recursive" ? measureExecutionTime(() => binarySearchIterative(dataset, target)) : null;
    const recData = method !== "iterative" ? measureExecutionTime(() => binarySearchRecursive(dataset, target)) : null;
    const res = (iterData || recData).result;
    const found = res.index !== -1 ? dataset[res.index] : null;

    lastIter = iterData ? `${iterData.avgTime.toFixed(4)} µs` : "— µs";
    lastRec = recData ? `${recData.avgTime.toFixed(4)} µs` : "— µs";
    lastSteps = `${res.steps} / ${Math.floor(Math.log2(n)) + 1}`;

    history.push({
      n,
      scenario: scenario.toUpperCase(),
      steps: res.steps,
      iterTime: iterData ? iterData.avgTime : null,
      recTime: recData ? recData.avgTime : null
    });

    detail = `
      <b>Pengujian Terakhir (n):</b> ${n.toLocaleString("id-ID")} wilayah<br>
      <b>Target Penduduk Dicari:</b> ${scenario === "worst" ? "Tidak ada di array (Worst Case)" : target.toLocaleString("id-ID") + " jiwa"}<br>
      <b>Status Pencarian:</b> ${found ? `Ditemukan (${found.wilayah}, indeks ke-${res.index})` : "Data tidak ditemukan"}<br>
      <b>Jumlah Langkah:</b> ${res.steps} kali (teori maks: ⌊log₂(${n})⌋ + 1 = ${Math.floor(Math.log2(n)) + 1})
    `;
  });

  if (lastDataset !== null) {
    renderTrace(lastDataset, lastTarget);
  }

  document.getElementById("kpiIter").textContent = lastIter;
  document.getElementById("kpiRec").textContent = lastRec;
  document.getElementById("kpiSteps").textContent = lastSteps;
  document.getElementById("singleResult").innerHTML = detail;
  updateChartAndTable(history);
}

function resetResults() {
  history.length = 0;
  updateChartAndTable(history);
  document.getElementById("kpiIter").textContent = "— µs";
  document.getElementById("kpiRec").textContent = "— µs";
  document.getElementById("kpiSteps").textContent = "—";
  document.getElementById("singleResult").innerHTML = "Hasil sudah di-reset. Silakan klik <b>Jalankan Benchmark Grafik</b> kembali.";
}

function runAllScenarios() {
  const useExact = document.getElementById("dataModeSelect").value === "exact_bps";
  const method = document.getElementById("methodSelect").value;
  const sizes = useExact ? [activeBPSData.length] : parseSizes();
  if (!sizes) {
    alert("Isi n dengan angka 1 sampai 500.000, pisahkan dengan koma. Contoh: 10, 50, 120, 300");
    return;
  }

  warmUpBinarySearch();
  // Bersihkan hasil sebelumnya supaya tabel & grafik rapi untuk 3 skenario
  history.length = 0;

  const scenarios = ["best", "average", "worst"];
  let lastIter = "— µs", lastRec = "— µs", lastSteps = "—";
  let lastDetail = "";
  let lastDataset = null, lastTarget = null;

  sizes.forEach(n => {
    const dataset = getDatasetForSize(n, useExact);
    scenarios.forEach(scenario => {
      const target = getTargetByScenario(dataset, scenario);
      lastDataset = dataset;
      lastTarget = target;

      const iterData = method !== "recursive" ? measureExecutionTime(() => binarySearchIterative(dataset, target)) : null;
      const recData = method !== "iterative" ? measureExecutionTime(() => binarySearchRecursive(dataset, target)) : null;
      const res = (iterData || recData).result;
      const found = res.index !== -1 ? dataset[res.index] : null;

      lastIter = iterData ? `${iterData.avgTime.toFixed(4)} µs` : "— µs";
      lastRec = recData ? `${recData.avgTime.toFixed(4)} µs` : "— µs";
      lastSteps = `${res.steps} / ${Math.floor(Math.log2(n)) + 1}`;

      history.push({
        n,
        scenario: scenario.toUpperCase(),
        steps: res.steps,
        iterTime: iterData ? iterData.avgTime : null,
        recTime: recData ? recData.avgTime : null
      });

      lastDetail = `
        <b>Mode Demo:</b> Perbandingan 3 Skenario (Best, Average, Worst)<br>
        <b>Ukuran Data Terakhir (n):</b> ${n.toLocaleString("id-ID")} wilayah<br>
        <b>Status Pencarian (Worst):</b> ${found ? `Ditemukan (${found.wilayah})` : "Data tidak ditemukan"}<br>
        <b>Langkah Maksimal:</b> ${res.steps} kali (teori maks: ⌊log₂(${n})⌋ + 1 = ${Math.floor(Math.log2(n)) + 1})
      `;
    });
  });

  if (lastDataset !== null) {
    renderTrace(lastDataset, lastTarget);
  }

  document.getElementById("kpiIter").textContent = lastIter;
  document.getElementById("kpiRec").textContent = lastRec;
  document.getElementById("kpiSteps").textContent = lastSteps;
  document.getElementById("singleResult").innerHTML = lastDetail;
  updateChartAndTable(history);
}

function openTeoriModal() {
  document.getElementById("teoriModal").classList.add("open");
}

function closeTeoriModal() {
  document.getElementById("teoriModal").classList.remove("open");
}

function openInfoModal() {
  document.getElementById("infoModal").classList.add("open");
}

function closeInfoModal() {
  document.getElementById("infoModal").classList.remove("open");
}

function downloadChartPNG() {
  const canvas = document.getElementById("runtimeChart");
  const link = document.createElement("a");
  link.download = "grafik-binary-search.png";
  link.href = canvas.toDataURL("image/png", 1.0);
  link.click();
}

function exportTableCSV() {
  if (!history.length) {
    alert("Belum ada data di tabel. Jalankan benchmark dulu ya!");
    return;
  }
  const headers = ["Input (n)", "Skenario", "Langkah", "Iteratif (us)", "Rekursif (us)", "Lebih Cepat"];
  const rows = history.map(r => {
    const winner = (r.iterTime !== null && r.recTime !== null)
      ? (r.iterTime < r.recTime ? "Iteratif" : "Rekursif")
      : "-";
    return [
      r.n,
      r.scenario,
      r.steps,
      r.iterTime !== null ? r.iterTime.toFixed(4) : "",
      r.recTime !== null ? r.recTime.toFixed(4) : "",
      winner
    ].join(",");
  });
  const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "hasil-benchmark-binary-search.csv";
  link.click();
}

function renderTrace(dataset, target) {
  const container = document.getElementById("traceContainer");
  const badge = document.getElementById("traceBadge");
  let low = 0, high = dataset.length - 1, step = 0;
  const rows = [];

  while (low <= high) {
    step++;
    const mid = Math.floor((low + high) / 2);
    const val = dataset[mid].penduduk;
    const label = `${dataset[mid].wilayah} (${val.toLocaleString("id-ID")})`;

    if (val === target) {
      rows.push(`
        <div class="trace-row found">
          <span class="trace-step-num">LANGKAH ${step}</span>
          <span class="trace-pointers">low=${low} | <span class="mid-val">mid=${mid}</span> | high=${high}</span>
          <span class="trace-action">✅ KETEMU: ${label}</span>
        </div>`);
      break;
    } else if (val < target) {
      rows.push(`
        <div class="trace-row">
          <span class="trace-step-num">LANGKAH ${step}</span>
          <span class="trace-pointers">low=${low} | <span class="mid-val">mid=${mid}</span> | high=${high}</span>
          <span class="trace-action">${val.toLocaleString("id-ID")} &lt; target → geser <b>low = ${mid + 1}</b> (cari kanan)</span>
        </div>`);
      low = mid + 1;
    } else {
      rows.push(`
        <div class="trace-row">
          <span class="trace-step-num">LANGKAH ${step}</span>
          <span class="trace-pointers">low=${low} | <span class="mid-val">mid=${mid}</span> | high=${high}</span>
          <span class="trace-action">${val.toLocaleString("id-ID")} &gt; target → geser <b>high = ${mid - 1}</b> (cari kiri)</span>
        </div>`);
      high = mid - 1;
    }
  }

  if (low > high) {
    rows.push(`
      <div class="trace-row not-found">
        <span class="trace-step-num">SELESAI</span>
        <span class="trace-pointers">low=${low} &gt; high=${high}</span>
        <span class="trace-action">❌ Target tidak ditemukan setelah ${step} langkah</span>
      </div>`);
  }

  badge.textContent = `${step} LANGKAH (n = ${dataset.length.toLocaleString("id-ID")})`;
  container.innerHTML = rows.join("");
}

function openDatasetModal() {
  document.getElementById("datasetSearchInput").value = "";
  renderDatasetTable("");
  document.getElementById("datasetModal").classList.add("open");
}

function closeDatasetModal() {
  document.getElementById("datasetModal").classList.remove("open");
}

function renderDatasetTable(keyword) {
  const tbody = document.getElementById("datasetModalBody");
  const info = document.getElementById("datasetCountInfo");
  const q = (keyword || "").trim().toLowerCase();

  const filtered = activeBPSData
    .map((item, idx) => ({ ...item, idx }))
    .filter(item => item.wilayah.toLowerCase().includes(q));

  info.textContent = `Menampilkan ${filtered.length} dari ${activeBPSData.length} wilayah`;

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="3" style="padding: 18px; color: var(--text-muted);">Wilayah tidak ditemukan.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      item => `
        <tr>
          <td style="font-family: var(--font-mono); font-weight: 700;">${item.idx}</td>
          <td style="text-align: left; font-weight: 600;">${item.wilayah}</td>
          <td style="text-align: right; font-family: var(--font-mono);">${item.penduduk.toLocaleString("id-ID")}</td>
        </tr>`
    )
    .join("");
}

// === EFEK SUARA HALUS (WEB AUDIO API) ===
let soundEnabled = true;
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playSfx(type = "click") {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === "click") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.06);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.start(now);
      osc.stop(now + 0.07);
    } else if (type === "pop") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(380, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.08);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    }
  } catch (error) {
    console.warn("SFX tidak dapat diputar:", error);
  }
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  const btn = document.getElementById("soundToggleBtn");
  btn.textContent = soundEnabled ? "🔊 SFX: ON" : "🔇 SFX: OFF";
  if (soundEnabled) playSfx("pop");
}

// Otomatis bunyi untuk semua tombol utama
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn || btn.id === "soundToggleBtn") return;
  if (btn.classList.contains("btn-primary")) {
    playSfx("pop");
  } else {
    playSfx("click");
  }
});