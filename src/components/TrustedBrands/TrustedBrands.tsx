import Marquee from "react-fast-marquee";

const TrustedBrands = () => {
    return (
        <div className="my-20">
            <p className="font-inter text-brand-navy mb-5 text-center text-2xl font-semibold tracking-wide uppercase underline">
                Trusted By Brands
            </p>
            <div className="relative">
                <div className="absolute inset-0 z-2 h-full w-10 bg-linear-to-r from-slate-100 via-slate-100 to-transparent md:w-52" />
                <Marquee speed={150}>
                    <img
                        src="/solar-edge.png"
                        className="mx-10 h-20 grayscale-100"
                        alt=""
                    />
                    <img
                        src="/solariboost_logo.png"
                        className="h-32 grayscale-100"
                        alt=""
                    />
                    <img
                        src="/growatt.png"
                        className="h-32 grayscale-100"
                        alt=""
                    />
                    <img
                        src="/energyAce-Logo.png"
                        className="mx-20 h-20 grayscale-100"
                        alt=""
                    />
                    <img src="/solis-logo.webp" className="mx-10 h-15 grayscale-100" alt="" />
                    <img
                        src="/sunsynk-logo.avif"
                        className="mx-20 h-13 grayscale-100"
                        alt=""
                    />
                    <img
                        src="/trinasolar-logo.png"
                        className="mr-5 h-13 grayscale-100"
                        alt=""
                    />
                </Marquee>
                <div className="absolute top-0 right-0 z-2 h-full w-10 bg-linear-to-l from-slate-100 via-slate-100 to-transparent md:w-52" />
            </div>
        </div>
    );
};

export default TrustedBrands;
