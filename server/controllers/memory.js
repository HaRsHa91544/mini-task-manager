const getMemoryInfoService = require("../services/memoryService");

const getMemoryInfo = async (req, res) => {
    const memoryInfo = await getMemoryInfoService();
    res.json(memoryInfo);
};

module.exports = getMemoryInfo;