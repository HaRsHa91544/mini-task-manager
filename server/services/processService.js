const systemInfo = require('systeminformation');
const psNode = require('ps-node');

const getProcessesService = async () => {
    const processes = await systemInfo.processes();
    const transformedProcesses = processes.list.map(process => {
        const { pid, name, cpu, mem } = process;
        return gettransformedProcesses(pid, name, cpu, mem);
    });
    return transformedProcesses;
};

const killProcessService = (pid) => {
    psNode.kill(pid);
    return;
};

const gettransformedProcesses = (pid, name, cpu, mem) => {
    cpu = Number(cpu.toFixed(3));
    mem = Number(mem.toFixed(3));
    return { pid, name, cpu, mem };
};

module.exports = { getProcessesService, killProcessService };