const getCpuInfoService = require("../services/cpuService");

const getCpuInfo = async (req, res) => {
    const cpuInfo = await getCpuInfoService();
    return res.status(200).json(cpuInfo);
};

module.exports = getCpuInfo;