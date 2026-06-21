const getCpuInfoService = require("../services/cpuService");

const getCpuInfo = async (req, res) => {
    const cpuInfo = await getCpuInfoService();
    res.json(cpuInfo);
};

module.exports = getCpuInfo;