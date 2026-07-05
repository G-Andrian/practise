import * as reportService from "../services/report.service.js";

export async function getGroupReport(req, res) {

    const { groupId } = req.params;
    const { dateFrom, dateTo } = req.query;

    try {
        const report = await reportService.getGroupReport(
            groupId,
            dateFrom,
            dateTo,
            req.user
        );

        res.json(report);
    } catch (err) {
        res.status(403).json({
            message: err.message
        });
    }

}