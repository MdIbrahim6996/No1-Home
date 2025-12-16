import Calculator from "../Calculator/Calculator";

const SavingsCalc = () => {
    return (
        <section
            id="calculator"
            className="my- relative mx-2 h-[130vh] overflow-hidden rounded-md py-20 md:px-[5%] md:py-40"
        >
            <picture className="absolute inset-0 h-full w-full overflow-hidden">
                {/* <source srcSet="/hero-mobile.webp" media="(max-width: 768px)" /> */}
                <img
                    src="/hero-new.jpg"
                    //    src={slides[index].image}
                    alt=""
                    className="hero_image h-full w-full object-cover"
                    loading="eager"
                    fetchPriority="high"
                />
            </picture>
            <div className="absolute inset-0 h-full w-full bg-black/50" />

            <div className="absolute inset-0 h-full w-full py-20">
                <p className="font-raleway text-brand-lime text-center text-3xl font-semibold md:text-5xl">
                    Solar Maintenance Savings & ROI Calculator
                </p>

                <div className="mx-auto mt-10 w-5xl">
                    <Calculator />
                </div>

                <div className="text-brand-light-bg mx-auto mt-10 grid w-5xl grid-cols-4 gap-3 text-center">
                    <div className="bg-brand-charcoal/20 border-brand-light-lime/20 flex flex-col justify-between rounded-lg border p-3 shadow-xl backdrop-blur-md">
                        <div className="text-sm leading-4">
                            Energy Output Recovery:{" "}
                        </div>
                        <div className="text-brand-lime text-lg font-extrabold">
                            15–30%
                        </div>
                    </div>
                    <div className="bg-brand-charcoal/20 border-brand-light-lime/20 flex flex-col justify-between rounded-lg border p-3 shadow-xl backdrop-blur-md">
                        <div className="text-sm leading-4">
                            Annual Savings:{" "}
                        </div>
                        <div className="text-brand-lime text-lg font-extrabold">
                            £200–£380
                        </div>
                    </div>
                    <div className="bg-brand-charcoal/20 border-brand-light-lime/20 flex flex-col justify-between rounded-lg border p-3 shadow-xl backdrop-blur-md">
                        <div className="text-sm">Panel Lifespan: </div>
                        <div className="text-brand-lime text-lg font-extrabold">
                            25+ years
                        </div>
                    </div>
                    <div className="bg-brand-charcoal/20 border-brand-light-lime/20 flex flex-col justify-between rounded-lg border p-3 shadow-xl backdrop-blur-md">
                        <div className="text-sm">Unexpected Repairs: </div>
                        <div className="text-brand-lime text-lg font-extrabold">
                            Avoid £££ bills
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SavingsCalc;
