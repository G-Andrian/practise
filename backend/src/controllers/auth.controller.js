import * as authService from "../services/auth.service.js";

export async function register(req, res) {

    try {

        const result = await authService.register(req.body);

        res.status(201).json(result);

    } catch (err) {

        res.status(400).json({
            message: err.message
        });

    }

}

export async function login(req, res) {

    try {

        const result = await authService.login(req.body);

        res.json(result);

    } catch (err) {

        res.status(401).json({
            message: err.message
        });

    }

}