import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackPageView } from "./utils/dataLayer";

const ScrollToTop = () => {
    const { pathname, search } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
        trackPageView(`${pathname}${search || ""}`, document.title);
    }, [pathname, search]);

    return null;
};

export default ScrollToTop;
