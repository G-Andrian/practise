import api from "./api";

export async function getGroupReport(groupId, dateFrom, dateTo) {
    const params = {};
    if (dateFrom) params.dateFrom = dateFrom;
    if (dateTo) params.dateTo = dateTo;
    const response = await api.get(`/reports/group/${groupId}`, { params });
    return response.data;
}