import jwt from "jsonwebtoken";

export function authMiddleware(req, res, next) {

    const header = req.headers.authorization;

    if (!header) {
        return res.status(401).json({
            message: "Токен відсутній"
        });
    }

    const token = header.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Некоректний токен"
        });
    }

    try {

        console.log("Authorization:", header);
console.log("Token:", token);
console.log("Secret:", process.env.JWT_SECRET);

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (err) {

    console.log(err);

    return res.status(401).json({
        message: "Недійсний токен"
    });

}

}