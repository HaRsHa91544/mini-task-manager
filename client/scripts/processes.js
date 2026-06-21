const processTableBody = document.querySelector('.process-table-body');
processTableBody.addEventListener('click', killProcessHandler);

async function killProcessHandler(e) {
    const isKillBtn = e.target.classList.contains('kill-process-btn');

    if (!isKillBtn) return;

    const processRow = e.target.closest('tr');
    const pid = Number(processRow.dataset.pid);

    const req = await fetch('http://localhost:3000/processes/kill', {
        method: 'POST',
        headers: {
            'Content-type': 'application/json'
        },
        body: JSON.stringify({ pid })
    });

    const res = await req.json();

    alert(res.message);

    processRow.remove();
}

async function getProcesses() {
    const req = await fetch('http://localhost:3000/processes');
    const res = await req.json();

    const { processes } = res;

    renderProcesses(processes);
}

function renderProcesses(processes) {
    let processesHTML = '';
    processes.forEach(process => {
        const { pid, name, cpu, mem } = process;
        processesHTML += `
            <tr data-pid=${pid}>
                <td class="process-table-td">${pid}</td>
                <td class="process-table-td">${name}</td>
                <td class="process-table-td">${cpu} %</td>
                <td class="process-table-td">${mem} %</td>
                <td class="process-table-td">
                    <button class="kill-process-btn">Kill</button>
                </td>
            </tr>
        `;
    });
    processTableBody.innerHTML = processesHTML;
}

getProcesses();