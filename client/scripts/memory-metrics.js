async function getMemoryMetrics() {
    const req = await fetch('http://localhost:3000/memory');
    const res = await req.json();
    renderMemoryMetrics(res);
}

function renderMemoryMetrics(memoryMetrics) {
    const memoryMetricsSection = document.querySelector('.memory-metrics');
    const memoryMetricsHTML = `
        <div class="metric-card">
                <h4 class="metric-name">Total Memory</h4>
                <h3 class="metric-value">${memoryMetrics.totalGB} GB</h3>
        </div>
        <div class="metric-card">
            <h4 class="metric-name">Used Memory</h4>
            <h3 class="metric-value">${memoryMetrics.usedGB} GB</h3>
        </div>
        <div class="metric-card">
            <h4 class="metric-name">Free Memory</h4>
            <h3 class="metric-value">${memoryMetrics.freeGB} GB</h3>
        </div>
        <div class="metric-card">
            <h4 class="metric-name">Memory Usage</h4>
            <h3 class="metric-value">${memoryMetrics.memoryUsage}%</h3>
        </div>
    `;
    memoryMetricsSection.innerHTML = memoryMetricsHTML;
}

setInterval(getMemoryMetrics, 2000);