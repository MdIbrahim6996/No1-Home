import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { useAutoFetch } from "../../hooks/useAutoFetch";
import { scrollToSection } from "../../utils/constants";

gsap.registerPlugin(SplitText, ScrollTrigger);

const AboutSection = () => {
    const textRef = useRef(null);

    const about = useAutoFetch<any>("/About");

    useGSAP(() => {
        const text = SplitText.create(textRef.current, {
            type: "lines",
            mask: "lines",
        });
        gsap.fromTo(
            text.lines,
            {
                y: "100%",
            },
            {
                y: "0%",
                stagger: 0.2,
                duration: 0.5,
                scrollTrigger: {
                    trigger: ".about",
                    start: "top 80%",
                },
            },
        );
    });
    return (
        <section
            id="about"
            className="about flex flex-col items-center gap-20 px-2 py-10 md:flex-row md:px-[5%]"
        >
            {/* LEFT CONTENT */}
            <div className="md:w-[50%]">
                <button className="bg-brand-lime text-brand-deep-navy font-spaceGrotesk rounded-md px-5 py-2 text-sm font-medium">
                    Why us ?
                </button>

                {/* <h2
                    // ref={textRef}
                    className="font-raleway tracking-tight text-4xl text-brand-midnight/80 leading-10 mt-6 md:mb-40 mb-20"
                >
                    <span className="text-brand-midnight font-medium">
                        No 1 Home’s
                    </span>{" "}
                    solar solutions help you save{" "}
                    <span className="text-brand-midnight font-medium">
                        money
                    </span>{" "}
                    while{" "}
                    <span className="text-brand-midnight font-medium">
                        giving
                    </span>{" "}
                    back to the{" "}
                    <span className="text-brand-midnight font-medium">
                        planet
                    </span>{" "}
                    . Our{" "}
                    <span className="text-brand-midnight font-medium">
                        experts
                    </span>{" "}
                    ensure top-quality
                    <span className="text-brand-midnight font-medium">
                        {" "}
                        installation
                    </span>{" "}
                    and{" "}
                    <span className="text-brand-midnight font-medium">
                        maximum
                    </span>{" "}
                    energy{" "}
                    <span className="text-brand-midnight font-medium">
                        savings
                    </span>{" "}
                    for every home.
                </h2> */}
                <h2
                    // ref={textRef}
                    className="font-raleway tracking-tigh text-brand-midnight mt-6 mb-20 text-4xl leading-10 md:mb-18"
                >
                    {/* {about?.title} */}
                    <p className="mb-10 font-medium">{about?.title}</p>
                    <p className="mb-3 text-justify text-lg leading-5">
                        {about?.para_1}
                    </p>
                    <p className="text-justify text-lg leading-5">
                        {about?.para_2}
                    </p>
                </h2>

                <div
                    onClick={() => scrollToSection("contact")}
                    className="text-brand-deep-navy flex h-full items-center"
                >
                    <button className="bg-brand-lime font-spaceGrotesk cursor-pointer gap-2 rounded-md px-5 py-2 font-medium transition-colors hover:bg-[--color-brand-midnight]">
                        Book Solar MOT
                    </button>
                    <button className="bg-brand-lime h-full cursor-pointer rounded-md px-5 py-2">
                        <ArrowUpRight size={23} />
                    </button>
                </div>
            </div>

            {/* RIGHT IMAGE GRID */}
            <div className="grid h-full grid-cols-2 gap-2 md:h-140 md:w-[55%]">
                <div className="col-span-2 row-span-2 h-140 overflow-hidden rounded-xl md:col-span-1 md:h-full">
                    <img
                        // src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?fm=jpg&q=80&w=800"
                        src="hero-prod.png"
                        alt="Solar panels on home roof"
                        className="h-full w-full object-cover"
                    />
                </div>
                <div className="h-70 overflow-hidden rounded-xl md:h-full">
                    <img
                        src="/about1.jpeg"
                        // src="https://plus.unsplash.com/premium_photo-1682148196781-8bbcdfd7f537?fm=jpg&q=80&w=800"
                        alt="Solar technician installing panels"
                        className="h-full w-full object-cover"
                    />
                </div>
                <div className="h-70 overflow-hidden rounded-xl md:h-full">
                    <img
                        src="/about2.jpeg"
                        // src="https://images.unsplash.com/photo-1691421740425-48ff22b6d442?fm=jpg&q=80&w=800"
                        alt="Modern solar setup on building"
                        className="h-full w-full scale-111 object-cover"
                    />
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
