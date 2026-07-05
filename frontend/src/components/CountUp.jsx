import { useEffect, useState } from "react";

function CountUp({ end = 0, duration = 800 }) {
    const [value, setValue] = useState(0);

    useEffect(() => {
        let rafId;
        const startTime = performance.now();
        const animate = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const current = Math.floor(progress * end);
            setValue(current);
            if (progress < 1) {
                rafId = requestAnimationFrame(animate);
            } else {
                setValue(end);
            }
        };
        rafId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(rafId);
    }, [end, duration]);

    return <span className="count">{value}</span>;
}

export default CountUp;
