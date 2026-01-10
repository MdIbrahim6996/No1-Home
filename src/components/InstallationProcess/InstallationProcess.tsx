import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { scrollToSection } from "../../utils/constants";
import Modal from "../Modal/Modal";
import { GrCertificate, GrServices } from "react-icons/gr";
import { MdMoveUp } from "react-icons/md";
import { LuMonitorCog } from "react-icons/lu";
import { FaRegCalendarAlt } from "react-icons/fa";

// import { useAutoFetch } from "../../hooks/useAutoFetch";

// const installationSteps = [
//     {
//         id: 1,
//         title: "Annual Solar Maintenance Visit",
//         subtitle:
//             "Every plan starts with a professional solar maintenance session.",
//         essential: "Annual panel cleaning.",
//         standard: "Cleaning + full electrical safety test.",
//         premium:
//             "Cleaning + safety test + advanced diagnostics in one complete service.",
//     },
//     {
//         id: 2,
//         title: "System Inspection & Diagnostic Checks",
//         reftext: "By Plan:",
//         subtitle:
//             "We inspect your solar system for health, safety and performance.",
//         essential: "Virtual system inspection.",
//         standard: "Detailed inverter diagnostics.",
//         premium: "Full diagnostics + thermal imaging + deep system testing.",
//     },
//     {
//         id: 3,
//         title: "Inverter & Output Performance Review",
//         reftext: "By Plan:",
//         subtitle:
//             "Your inverter is checked and your system output is analysed.",
//         essential: "Basic inverter check.",
//         standard: "Advanced inverter diagnostics + performance guarantee.",
//         premium: "Full inverter optimisation + annual efficiency tuning.",
//     },
//     {
//         id: 4,
//         title: "Call-Outs & Support Access",
//         reftext: "By Plan:",
//         subtitle: "Need help? Your response speed depends on your plan.",
//         essential: "Standard support.",
//         standard: "Priority call-out response.",
//         premium: "Unlimited call-outs included (no extra fees).",
//     },
//     {
//         id: 5,
//         title: "Reporting & Monitoring",
//         reftext: "By Plan:",
//         subtitle:
//             "Every visit ends with a clear summary of your system’s condition.",
//         essential: "Basic output report.",
//         standard: "Full technician photo report.",
//         premium:
//             "Full report + remote monitoring setup + battery health check.",
//     },
//     {
//         id: 6,
//         title: "Protection, Guarantees & Annual Review",
//         reftext: "By Plan:",
//         subtitle: "We keep your system safe and efficient long-term.",
//         essential: "Annual report reminder.",
//         standard: "System performance guarantee.",
//         premium:
//             "Parts & labour warranty (up to £X/yr) + extended lifetime guarantee.",
//     },
// ];

const subtextContent = [
    "Deep Clean + 25 Point Health Check",
    "Performance Report + Solar MOT Certificate",
    "If Installed by Someone - We Onboard & Take Over",
    "Pay £250 online for the Solar MOT",
    "Your plan then bills monthly by direct debit",
];

const newCards = [
    {
        id: 1,
        title: "Book & Pay|Solar MOT.",
        icon: <FaRegCalendarAlt className="text-brand-deep-navy" size={60} />,
    },
    {
        id: 2,
        title: "Service &|Maintenance",
        icon: <GrServices className="text-brand-deep-navy" size={60} />,
    },
    {
        id: 3,
        title: "Report &|Cetificate",
        icon: <GrCertificate className="text-brand-deep-navy" size={60} />,
    },
    {
        id: 4,
        title: "Pick a|Monthly Plan",
        icon: <MdMoveUp className="text-brand-deep-navy" size={60} />,
    },
    {
        id: 5,
        title: "Fulfilment &|Implementation",
        icon: <LuMonitorCog className="text-brand-deep-navy" size={60} />,
    },
];
// const newCards = [
//     {
//         id: 1,
//         title: "Deep clean + 25-point health check.",
//         icon: <SiDeepin className="text-brand-deep-navy" size={60} />,
//     },
//     {
//         id: 2,
//         title: "Performance report + Solar MOT certificate",
//         icon: (
//             <GrDocumentPerformance className="text-brand-deep-navy" size={60} />
//         ),
//     },
//     {
//         id: 3,
//         title: "If installed by someone else — we onboard and take over",
//         icon: <GrInstall className="text-brand-deep-navy" size={60} />,
//     },
//     {
//         id: 4,
//         title: "After MOT, choose a plan and move to monthly maintenance",
//         icon: <MdMoveUp className="text-brand-deep-navy" size={60} />,
//     },
//     {
//         id: 5,
//         title: "Reporting & Monitoring",
//         icon: <LuMonitorCog className="text-brand-deep-navy" size={60} />,
//     },
//     {
//         id: 6,
//         title: "Protection, Guarantees & Annual Review",
//         icon: (
//             <AiOutlineFileProtect className="text-brand-deep-navy" size={60} />
//         ),
//     },
// ];

const InstallationProcess = () => {
    const textRef = useRef(null);
    const subtextRef = useRef(null);

    const [open, setOpen] = useState(false);

    // const install = useAutoFetch<any>("/InstallationProcess");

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
    return (
        <section
            id="installation"
            className="install relative mt-1.5 min-h-screen overflow-hidden bg-emerald-900 md:mx-2 md:rounded-md"
        >
            <img
                src="/panel-install.jpg"
                className="absolute inset-0 h-full w-full object-cover"
                alt=""
            />
            <div className="absolute inset-0 bg-black/50" />

            <div className="relative px-2 py-20 md:px-[5%]">
                <div className="text-brand-lime mb-24 space-y-2 text-center">
                    <h2
                        ref={textRef}
                        className="font-raleway text-3xl font-semibold md:text-5xl"
                    >
                        Start with a Solar MOT.
                    </h2>
                    <div
                        ref={subtextRef}
                        className="mx-auto mt-15 w-fit space-y-1"
                    >
                        {subtextContent.map((text, index) => (
                            <p
                                className={`font-inter ${index % 2 !== 0 ? "bg-brand-lime/40" : "bg-brand-navy/40"} text-brand-light-bg/90 w-fi mx-auto rounded-full px-6 py-1 text-lg backdrop-blur-xl`}
                            >
                                {text}
                            </p>
                        ))}
                    </div>
                    <div className="mx-auto mt-6 flex w-fit items-center gap-2 md:mt-7">
                        <button
                            onClick={() => scrollToSection("contact")}
                            className="border-brand-lime bg-brand-lime text-brand-midnight font-spaceGrotesk cursor-pointer gap-2 rounded-md border px-5 py-2 text-sm font-medium"
                        >
                            Book Solar MOT
                        </button>
                        <button
                            onClick={() => setOpen(true)}
                            className="border-brand-lime text-brand-lime font-spaceGrotesk cursor-pointer gap-2 rounded-md border px-5 py-2 text-sm font-medium"
                        >
                            View 25 Points Checklist
                        </button>
                    </div>
                    <Modal isOpen={open} onClose={() => setOpen(false)} />

                    {/* <p
            ref={subtextRef}
            className="font-inter text-brand-light-bg/90 ml-auto w-[90%] max-w-md pt-5 text-base leading-5.5 md:mt-0 md:pt-24"
          >
            Our dedicated team of engineers offer end-to-end solar maintenance
            care and solutions to meet your needs. This is what the process
            looks like, once you’ve booked a plan
          </p> */}
                </div>

                {/* <div className="install-grid grid h-full gap-2 md:grid-cols-3 md:gap-3">
                    {newCards.map((item) => (
                        <NewCard
                            key={item.id}
                            itemNo={item.id}
                            title={item.title}
                            icon={item.icon}
                        />
                    ))}
                </div> */}
                <div className="install-grid relative grid h-full gap-2 md:grid-cols-5 md:gap-6">
                    {newCards.map((item) => (
                        <div
                            onClick={
                                item.title === "Pick a Monthly Plan"
                                    ? () => scrollToSection("pricing")
                                    : undefined
                            }
                            className="bg-brand-lime relative z-2 flex h-50 cursor-pointer flex-col justify-between rounded-md p-3"
                        >
                            <div className="mx-auto w-fit">{item.icon}</div>
                            <div>
                                <p className="text-brand-deep-navy mx-auto flex w-fit items-end text-center text-2xl leading-6.5 font-medium">
                                    {item.title.split("|")[0]}
                                </p>
                                <p className="text-brand-deep-navy mx-auto flex w-fit items-end text-center text-2xl leading-6.5 font-medium">
                                    {item.title.split("|")[1]}
                                </p>
                            </div>
                        </div>
                    ))}
                    <div className="border-brand-lime absolute top-1/2 z-1 w-full border-b-2"></div>
                </div>
                {/* <div className="install-grid grid h-full gap-2 md:grid-cols-3 md:gap-3">
          {installationSteps.map((item) => (
            <InstallationCard
              key={item.id}
              itemNo={item.id}
              title={item.title}
              reftext={item.reftext}
              subtitle={item.subtitle}
              essential={item.essential}
              standard={item.standard}
              premium={item.premium}
            />
          ))}
        </div> */}
            </div>
        </section>
    );
};

export default InstallationProcess;
