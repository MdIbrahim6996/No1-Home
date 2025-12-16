import { useGSAP } from "@gsap/react";
// import { RiDoubleQuotesR } from "react-icons/ri";

const testimonials = [
    {
        quote: "Bill dropped after the Solar MOT — upgraded to Plus.",
        author: "James Turner",
        role: "Homeowner",
    },
    {
        quote: "Installer vanished; they took over and fixed two faults fast.",
        author: "Clarke Houston",
        role: "Customer",
    },
    {
        quote: "Clear photos, clear report, extra kWh we can see.",
        author: "Daniel Hughes",
        role: "Homeowner",
    },
];

import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useEffect, useRef, useState } from "react";
import { useAutoFetch } from "../../hooks/useAutoFetch";
// import NewTestimonialCard from "../NewTestimonialCard/NewTestimonialCard";
import TestimonialSlider from "../Test";
gsap.registerPlugin(SplitText);

const NewTestimonial = () => {
    const textRef = useRef(null);
    const subtextRef = useRef(null);
    const testimonial = useAutoFetch<any>("/Testimonial");

    useGSAP(() => {
        const text = SplitText.create(textRef.current, {
            type: "lines",
            mask: "lines",
        });
        const subtext = SplitText.create(subtextRef.current, {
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
                    trigger: ".install",
                    start: "top 70%",
                },
            },
        );
        gsap.fromTo(
            subtext.lines,
            {
                y: "100%",
            },
            {
                y: "0%",
                stagger: 0.2,
                duration: 0.5,
                delay: 0.5,
                scrollTrigger: {
                    trigger: ".install",
                    start: "top center",
                },
            },
        );
        gsap.fromTo(
            ".install-grid .card",
            {
                y: "100%",
                opacity: 0,
            },
            {
                y: "0%",
                opacity: 1,
                stagger: 0.2,
                duration: 0.5,
                delay: 0.5,
                scrollTrigger: {
                    trigger: ".install-grid",
                    start: "top 70%",
                },
            },
        );
    });

    const visibleCount = 3; // number of visible cards
    const sliderRef = useRef<HTMLDivElement | null>(null);

    // Clone for infinite loop
    const slides = [
        ...testimonials.slice(-visibleCount),
        ...testimonials,
        ...testimonials.slice(0, visibleCount),
    ];

    const [index, setIndex] = useState<number>(visibleCount);
    const [_, setTransition] = useState<boolean>(true);
    // Auto slide
    useEffect(() => {
        const id = setInterval(() => {
            setTransition(true);
            setIndex((i) => i + 1);
        }, 5000);

        return () => clearInterval(id);
    }, []);

    // Handle infinite reset
    useEffect(() => {
        const slider = sliderRef.current;
        if (!slider) return;

        const handleEnd = () => {
            if (index === slides.length - visibleCount) {
                setTransition(false);
                setIndex(visibleCount);
            }

            if (index === 0) {
                setTransition(false);
                setIndex(testimonials.length);
            }
        };

        slider.addEventListener("transitionend", handleEnd);
        return () => slider.removeEventListener("transitionend", handleEnd);
    }, [index, slides.length]);

    return (
        <section
            id="testimonial"
            className="testimonial font-montserrat h-scree mt-20 overflow-hidden py-20 md:mx-2 md:rounded-t-md"
        >
            <div className="text-brand-midnight mb-8 items-start gap-2 md:flex md:px-[5%]">
                <h2
                    ref={textRef}
                    className="font-raleway text-3xl font-semibold md:text-5xl"
                >
                    {/* {testimonial?.header} */}
                    What Homeowners Say
                </h2>
                <p
                    ref={subtextRef}
                    className="font-inter ml-auto w-[90%] max-w-md pt-5 text-justify text-base leading-5.5 md:mt-0 md:pt-24"
                >
                    {testimonial?.subheader}
                </p>
            </div>
            <div className="text-brand-deep-navy mr-16 ml-auto flex w-fit items-center gap-15 text-center">
                <p>
                    <span className="mb-4 text-4xl font-medium">4.8/5</span>
                    <br />
                    <span className="text-lg font-medium">Rating</span>
                </p>
                {/* <div className="font-semibold text-3xl flex items-center gap-">
                    {" "}
                    <svg
                        viewBox="0 0 20 20"
                        className="h-12 w-12"
                        aria-hidden="true"
                    >
                        <path
                            d="M10 1.5 12.47 7l5.53.4-4.2 3.57 1.29 5.37L10 13.9 4.91 16.3l1.29-5.33-4.2-3.57 5.53-.4L10 1.5Z"
                            fill="#00B67A"
                        />
                    </svg>
                    <p>TrustPilot</p>
                </div> */}
                <p>
                    <span className="mb-4 text-4xl font-medium">4500+</span>
                    <br />
                    <span className="text-lg font-medium">
                        Verified Reviews
                    </span>
                </p>
            </div>

            <div className="mx-2 mt-15 w-fit gap-10 md:mx-auto md:grid-cols-4 md:gap-5">
                <div className="overflow-hidden">
                    <TestimonialSlider />
                </div>
            </div>
            {/* 
            <div className="mx-2 mt-15 grid grid-cols-1 gap-10 md:mx-20 md:grid-cols-4 md:gap-5">
                <div className="">
                    <RiDoubleQuotesR
                        size={80}
                        className="fill-brand-deep-navy stroke-brand-light-lime"
                    />
                    <p className="text-brand-deep-navy mt-20 text-5xl capitalize">
                        What our Customers are saying
                    </p>
                </div>
                <div className="col-span-3 overflow-hidden">
                    <TestimonialSlider />
                </div>
            </div> */}
        </section>
    );
};

export default NewTestimonial;
