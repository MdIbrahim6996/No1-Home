// import HeroCarousel from "./components/Carousel";
import { useEffect } from "react";
// import Footer from "./components/Footer/Footer";
// import BeforeAfterSlider from "./components/ImageSlider";
// import Navbar from "./components/MobileNav";
import Navbar from "./components/Navbar/Navbar";
// import HeroCarousel from "./components/NewCarousel";
import Home from "./pages/Home/Home";
import Clarity from "@microsoft/clarity";
import NewFooter from "./components/NewFooter/NewFooter";
const projectId = "uix0872qy1";

// G-LJBT3R5ZWC GA4 measruement id
const App = () => {
    useEffect(() => {
        Clarity.init(projectId);
        // @ts-ignore
        window.dataLayer.push({ event: "test_event" });
    }, []);
    return (
        <>
            {/* <BeforeAfterSlider
                beforeSrc="/before-1.png"
                afterSrc="/after-1.png"
            />
            <BeforeAfterSlider
                beforeSrc="/before-2.png"
                afterSrc="/after-2.png"
            />
            <BeforeAfterSlider
                beforeSrc="/before-3.png"
                afterSrc="/after-3.png"
            /> */}
            {/* <GlassCard /> */}
            {/* <HeroCarousel /> */}
            <Navbar />
            <Home />
            <NewFooter />
            {/* <Footer /> */}
        </>
    );
};

export default App;
