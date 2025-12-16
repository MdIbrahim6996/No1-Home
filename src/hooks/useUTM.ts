import { useEffect, useState } from "react";

interface UTMData {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_term?: string;
    utm_content?: string;
    gclid?: string;
    fbclid?: string;
}

export function useUTM() {
    const [utm, setUTM] = useState<UTMData>({});

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);

        const data: UTMData = {
            utm_source:
                params.get("utm_source") ||
                localStorage.getItem("utm_source") ||
                "",
            utm_medium:
                params.get("utm_medium") ||
                localStorage.getItem("utm_medium") ||
                "",
            utm_campaign:
                params.get("utm_campaign") ||
                localStorage.getItem("utm_campaign") ||
                "",
            utm_term:
                params.get("utm_term") ||
                localStorage.getItem("utm_term") ||
                "",
            utm_content:
                params.get("utm_content") ||
                localStorage.getItem("utm_content") ||
                "",
            gclid: params.get("gclid") || localStorage.getItem("gclid") || "",
            fbclid:
                params.get("fbclid") || localStorage.getItem("fbclid") || "",
        };
        setUTM(data);
        Object.entries(data).forEach(([key, value]) => {
            if (value) localStorage.setItem(key, value);
        });
    }, []);

    return utm;
}
