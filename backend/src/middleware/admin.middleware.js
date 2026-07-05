export default function admin(req, res, next) {

    if (req.user.role !== "ADMIN") {

        return res.status(403).json({
            message: "Доступ заборонено"
        });

    }

    next();

}