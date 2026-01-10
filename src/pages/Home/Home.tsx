import { useEffect } from "react";
import About from "../../components/About/About";
// import AdditionalExtra from "../../components/AdditionalExtra/AdditionalExtra";
// import AdditionalExtra from "../../components/AdditionalExtra/AdditionalExtra";
import Benefits from "../../components/Benefits/Benefits";
import Contact from "../../components/Contact/Contact";
import FAQs from "../../components/FAQs/FAQs";
import Hero from "../../components/Hero/Hero";
import InstallationProcess from "../../components/InstallationProcess/InstallationProcess";
import NewTestimonial from "../../components/NewTestimonial/NewTestimonial";
import Pricing from "../../components/Pricing/Pricing";
// import ROI from "../../components/ROI/ROI";
// import SavingsCalc from "../../components/SavingsCalc/SavingsCalc";
// import Testimonial from "../../components/Testimonial/Testimonial";
import TrustedBrands from "../../components/TrustedBrands/TrustedBrands";
import useCity from "../../hooks/useCity";
import MaintenancePlan from "../../components/MaintenancePlan/MaintenancePlan";
// import TestimonialSlider from "../../components/Test";

const Home = () => {
    const city = useCity() ?? "City";
    useEffect(() => {
        if (!city) return;

        document.title = `Solar Maintenance in ${city} | Solar MOT & Monthly Plans`;
        let meta: HTMLMetaElement | null = document.querySelector(
            "meta[name='description']",
        );

        if (!meta) {
            meta = document.createElement("meta");
            meta.name = "description";
            document.head.appendChild(meta);
        }

        meta.setAttribute(
            "content",
            `Premium solar maintenance for homeowners in ${city}. Start with a Solar MOT: clean + 25-point check, report & certificate. Then choose a monthly plan. Book today.`,
        );
    }, [city]);

    return (
        <>
            <div className="bg-slate-100">
                <Hero />
                {/* <SavingsCalc /> */}
                <InstallationProcess />
                <Pricing />
                <Benefits />
                <MaintenancePlan />
                {/* <ROI /> */}
                <TrustedBrands />
                <About />
                {/* <TestimonialSlider/> */}
                <NewTestimonial />
                {/* <Testimonial /> */}
                <FAQs />
                <Contact />
            </div>
        </>
    );
};

export default Home;