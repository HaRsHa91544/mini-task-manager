const systemInfo = require('systeminformation');

const getCpuInfoService = async () => {
    const { currentLoad: cpuUsage } = await systemInfo.currentLoad();

    const { brand, cores, speed } = await systemInfo.cpu();

    return {
        brand,
        cores,
        speed,
        cpuUsage: Number(cpuUsage.toFixed(2)),
    };
};

module.exports = getCpuInfoService;