import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useEffect, useRef, useState } from "react";
import useCity from "../../hooks/useCity";
import { scrollToSection } from "../../utils/constants";

gsap.registerPlugin(SplitText);

const slides = [
    {
        id: 0,
        title: "Power Your Home With Clean Energy.",
        subtitle:
            "Cut energy bills, increase property value, and enjoy uninterrupted solar power with our expert installation and high-efficiency panels.",
        image: "/hero-prod.png",
    },
    {
        id: 1,
        title: "Harness Your Home’s Natural Sunlight.",
        subtitle:
            "At No1 Home Solar, we help homeowners unlock their property’s natural energy potential. Save money, reduce your carbon footprint, and power your home sustainably with premium solar systems.",
        image: "/hero-desktop.webp",
    },

    {
        id: 2,
        title: "Switch to Solar. Save More Every Month.",
        subtitle:
            "Lower your monthly bills, reduce your carbon footprint, and enjoy clean energy independence with trusted solar professionals.",
        image: "/hero-2.jpg",
    },
];

const Hero = () => {
    const [index, setIndex] = useState<number>(0);
    // const [calcOpen, setCalcOpen] = useState(false);
    const [_, setCalcOpen] = useState(false);

    const titleRef = useRef(null);
    const subtitleRef = useRef(null);

    // const hero = useAutoFetch<any>("/Hero");
    const city = useCity() ?? "City";
    useGSAP(
        () => {
            if (!titleRef.current || !subtitleRef.current) return;

            // Create fresh SplitText instances
            const titleSplit = new SplitText(titleRef.current, {
                type: "lines",
                linesClass: "split-line",
            });

            const subtitleSplit = new SplitText(subtitleRef.current, {
                type: "lines",
                linesClass: "split-line",
            });

            const tl = gsap.timeline();

            tl.fromTo(
                titleSplit.lines,
                { yPercent: 100, opacity: 0 },
                {
                    yPercent: 0,
                    opacity: 1,
                    stagger: 0.2,
                    duration: 0.8,
                    ease: "power3.out",
                    delay: 0.1,
                },
            ).fromTo(
                subtitleSplit.lines,
                { yPercent: 100, opacity: 0 },
                {
                    yPercent: 0,
                    opacity: 1,
                    stagger: 0.1,
                    duration: 0.7,
                    ease: "power3.out",
                    delay: 0.1,
                },
                "-=0.3",
            );

            // Image fade/zoom – always ends at opacity:1, scale:1
            tl.fromTo(
                "#hero .hero_image",
                { opacity: 0, scale: 1.05 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 1.5,
                    ease: "power3.out",
                },
                0,
            );

            // 🔥 IMPORTANT: cleanup so SplitText doesn't keep nesting
            return () => {
                titleSplit.revert();
                subtitleSplit.revert();
                gsap.killTweensOf("#hero .hero_image");
                gsap.killTweensOf(titleSplit.lines);
                gsap.killTweensOf(subtitleSplit.lines);
            };
        },
        { dependencies: [index, city] },
    );

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % slides.length);
        }, 8000);

        return () => clearInterval(interval);
    }, [index]);
    return (
        <section
            id="home"
            className="relative flex h-screen flex-col justify-end overflow-hidden px-4 pb-20 md:m-1.5 md:rounded-lg md:px-10 md:pb-10"
        >
            <picture className="absolute inset-0 h-screen w-full overflow-hidden">
                {/* <source srcSet="/hero-mobile.webp" media="(max-width: 768px)" /> */}
                <img
                    src="/hero-prod.png"
                    //    src={slides[index].image}
                    alt=""
                    className="hero_image h-full w-full object-cover"
                    loading="eager"
                    fetchPriority="high"
                />
            </picture>
            {/* Overlay for better contrast */}
            <div className="absolute inset-0 hidden bg-linear-to-b from-black/15 via-black/45 via-55% to-black/90 md:block" />
            <div className="absolute inset-0 bg-linear-to-b from-[rgba(0,0,0,0.15)] via-[rgba(0,0,0,0.85)] via-65% to-[rgba(0,0,0,0.9)] md:hidden" />

            {/* Content */}
            <div className="relative md:max-w-3xl">
                <h1
                    // ref={titleRef}
                    className="will-change-opacity font-raleway text-brand-light-bg text-4xl leading-12 font-semibold will-change-transform md:text-6xl md:leading-16"
                >
                    Solar Maintenance for Homeowners in{" "}
                    <span className="capitalize">{city}</span>
                </h1>
                <p
                    // ref={subtitleRef}
                    className="will-change-opacity font-inter text-brand-lime mt-4 text-justify text-base leading-4.5 will-change-transform md:text-lg md:leading-5.5"
                >
                    More output. Fewer surprises. Nationwide cover even if your
                    installer isn’t around.
                </p>
                <p
                    // ref={subtitleRef}
                    className="will-change-opacity font-inter text-brand-lime md:text-s mt-1 max-w-xl text-justify text-base leading-4.5 tracking-tight will-change-transform md:leading-5.5"
                >
                    Start with a Solar MOT clean + 25-point health check, report
                    & certificate.
                </p>

                <div className="mt-6 flex items-center gap-2 md:mt-7">
                    <button
                        onClick={() => scrollToSection("contact")}
                        className="border-brand-lime bg-brand-lime text-brand-midnight font-spaceGrotesk cursor-pointer gap-2 rounded-md border px-5 py-2 text-sm font-medium"
                    >
                        Book Solar MOT
                    </button>
                    <button
                        onClick={() => scrollToSection("pricing")}
                        className="border-brand-lime text-brand-lime font-spaceGrotesk cursor-pointer gap-2 rounded-md border px-5 py-2 text-sm font-medium"
                    >
                        View Plans
                    </button>
                </div>

                <div className="font-inter text-brand-lime mt-4 grid grid-cols-3 text-lg">
                    <div className="flex items-center gap-1">
                        <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path d="M9 12l2 2 4-4M12 22C6.48 22 2 17.52 2 12S6.48 2 12 2s10 4.48 10 10-4.48 10-10 10z" />
                        </svg>
                        Local technicians
                    </div>

                    <div className="flex items-center gap-1">
                        <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path d="M9 12l2 2 4-4M12 22C6.48 22 2 17.52 2 12S6.48 2 12 2s10 4.48 10 10-4.48 10-10 10z" />
                        </svg>
                        Nationwide cover
                    </div>

                    <div className="flex items-center gap-1">
                        <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path d="M9 12l2 2 4-4M12 22C6.48 22 2 17.52 2 12S6.48 2 12 2s10 4.48 10 10-4.48 10-10 10z" />
                        </svg>
                        24/7 Emergency assistance
                    </div>
                    <div className="flex items-center gap-1">
                        <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path d="M9 12l2 2 4-4M12 22C6.48 22 2 17.52 2 12S6.48 2 12 2s10 4.48 10 10-4.48 10-10 10z" />
                        </svg>
                        Fully insured
                    </div>
                    <div className="flex items-center gap-1">
                        <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path d="M9 12l2 2 4-4M12 22C6.48 22 2 17.52 2 12S6.48 2 12 2s10 4.48 10 10-4.48 10-10 10z" />
                        </svg>
                        Working-at-Height trained
                    </div>
                    <div className="flex items-center gap-1">
                        <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path d="M9 12l2 2 4-4M12 22C6.48 22 2 17.52 2 12S6.48 2 12 2s10 4.48 10 10-4.48 10-10 10z" />
                        </svg>
                        MCS-aligned methods
                    </div>
                </div>
            </div>

            <div className="absolute top-40 -right-18 w-fit rotate-90 gap-2 md:hidden">
                <button
                    onClick={() => setCalcOpen(true)}
                    className="bg-brand-lime text-brand-deep-navy font-spaceGrotesk rounded-b-md px-6 py-1 text-sm font-semibold"
                >
                    Calculate Savings
                </button>
            </div>

            {/* {calcOpen && (
        <div className="absolute top-0 left-0 z-100 md:hidden">
          <Calculator handleClose={() => setCalcOpen(false)} />
        </div>
      )}
      <div className="absolute top-20 right-4 hidden w-fit gap-2 md:block">
        <Calculator />
      </div> */}
        </section>
    );
};

export default Hero;
