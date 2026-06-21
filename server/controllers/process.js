const { getProcessesService, killProcessService } = require("../services/processService");

const getProcesses = async (req, res) => {
    const processes = await getProcessesService();
    return res.status(200).json({ success: true, processes });
};

const killProcess = (req, res) => {
    const { pid } = req.body;
    if (pid === undefined || pid === null) return res.status(400).json({ success: false, message: 'Process ID is not found' });
    killProcessService(pid);
    return res.status(200).json({ success: true, message: `${pid} Process Killed` });
}

module.exports = { getProcesses, killProcess };