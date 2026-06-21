async function getCpuMetrics() {
    const req = await fetch('http://localhost:3000/cpu');
    const res = await req.json();
    renderCpuMetrics(res);
}

function renderCpuMetrics(cpuMetrics) {
    const cpuMetricsSection = document.querySelector('.cpu-metrics');
    const cpuMetricsHTML = `
        <div class="metric-card">
                <h4 class="metric-name">Brand</h4>
                <h3 class="metric-value">${cpuMetrics.brand}</h3>
        </div>
        <div class="metric-card">
            <h4 class="metric-name">Cores</h4>
            <h3 class="metric-value">${cpuMetrics.cores}</h3>
        </div>
        <div class="metric-card">
            <h4 class="metric-name">Speed</h4>
            <h3 class="metric-value">${cpuMetrics.speed} GHz</h3>
        </div>
        <div class="metric-card">
            <h4 class="metric-name">CPU Usage</h4>
            <h3 class="metric-value">${cpuMetrics.cpuUsage}%</h3>
        </div>
    `;
    cpuMetricsSection.innerHTML = cpuMetricsHTML;
}

setInterval(getCpuMetrics, 2000);