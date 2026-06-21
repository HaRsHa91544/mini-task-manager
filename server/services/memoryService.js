const systemInfo = require('systeminformation');

const getMemoryInfoService = async () => {
    const { total, used, free } = await systemInfo.mem();

    const giga = 1000000000;

    const totalGB = Number((total / giga).toFixed(2));
    const usedGB = Number((used / giga).toFixed(2));
    const freeGB = Number((free / giga).toFixed(2));

    const memoryUsage = Number(((usedGB / totalGB) * 100).toFixed(2));

    return { totalGB, usedGB, freeGB, memoryUsage };
};

module.exports = getMemoryInfoService;