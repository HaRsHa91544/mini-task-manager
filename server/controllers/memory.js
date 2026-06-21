const getMemoryInfoService = require("../services/memoryService");

const getMemoryInfo = async (req, res) => {
    const memoryInfo = await getMemoryInfoService();
    return res.status(200).json(memoryInfo);
};

module.exports = getMemoryInfo;