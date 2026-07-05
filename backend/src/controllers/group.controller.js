import * as groupService from "../services/group.service.js";

export async function getGroups(req, res) {
    const groups = await groupService.getAllGroups();
    res.json(groups);
}

export async function createGroup(req, res) {
    const group = await groupService.createGroup(req.body);
    res.status(201).json(group);
}

export async function update(req, res) {
    try {
        const group = await groupService.updateGroup(
            req.params.id,
            req.body
        );

        res.json(group);
    } catch {
        res.status(400).json({
            message: "Помилка оновлення"
        });
    }
}

export async function deleteGroup(req, res) {
    await groupService.deleteGroup(req.params.id);

    res.json({
        message: "Групу видалено"
    });
}

export { update as updateGroup };