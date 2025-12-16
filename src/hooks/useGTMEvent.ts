type GTMEvent = {
    event: string;
    [key: string]: any;
};

const useGTMEvent = () => {
    const pushEvent = (eventData: GTMEvent): void => {
        if (!import.meta.env.PROD) return;
        (window as any).dataLayer = (window as any).dataLayer || [];
        (window as any).dataLayer.push(eventData);
    };

    return { pushEvent };
};

export default useGTMEvent;
