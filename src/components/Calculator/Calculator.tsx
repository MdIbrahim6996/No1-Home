import { useState } from "react";

export default function Calculator({
  handleClose,
}: {
  handleClose?: () => void;
}) {
  const [size, setSize] = useState(4);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [price, setPrice] = useState(0.3);
  const [uplift, setUplift] = useState(20);

  // const YIELD_PER_KW = 850;

  // const nf = new Intl.NumberFormat("en-GB", {
  //   maximumFractionDigits: 0,
  // });

  // const cf = new Intl.NumberFormat("en-GB", {
  //   style: "currency",
  //   currency: "GBP",
  // });

  // const base = size * YIELD_PER_KW;
  // const extra = base * (uplift / 100);
  // const saving = extra * price;

  return (
    // <div className="scrollbar-hide bg-brand-charcoal/20 font-spaceGrotesk relative h-screen max-w-screen overflow-y-scroll rounded-md border border-black/10 p-3 shadow-xl backdrop-blur-md md:h-[85vh] md:w-90">
    <div className="bg-brand-charcoal/20 font-spaceGrotesk rounded-md border border-black/10 p-4 shadow-xl backdrop-blur-md">
      <button
        onClick={handleClose}
        className="bg-brand-lime text-brand-deep-navy mb-5 w-fit rounded-full p-1 px-6 font-semibold md:hidden"
      >
        Close X
      </button>
      <h2 className="text-brand-light-bg text-center text-xl leading-5 font-semibold">
        Slide to your system size — see extra energy and £ your clean, tuned
        system can unlock.
      </h2>
      <p className="text-gray-60 text-brand-light-lime text- mt-4 mb-8 text-center">
        We use UK norms: 850 kWh/kW/yr baseline, +20% boost from maintenance,
        and £0.30/kWh.
      </p>

      {/* Slider */}
      <div>
        <div className="text-brand-light-lime flex justify-between font-semibold">
          <span>System size</span>
          <span>{size} kW</span>
        </div>
        <input
          type="range"
          min="1"
          max="20"
          step="0.5"
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          className="custom-slider accent-brand-navy mt-3 w-full"
        />
      </div>

      {/* Advanced Toggle */}
      <div
        className="text-brand-lime mt-3 cursor-pointer text-sm underline"
        onClick={() => setShowAdvanced(!showAdvanced)}
      >
        Advanced settings
      </div>

      {/* Advanced Box */}
      {showAdvanced ? (
        <div className="mt-3 space-y-3">
          <div>
            <label className="text-brand-light-bg font-medium">
              Unit price (p/kWh)
            </label>
            <input
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="border-brand-light-lime/20 mt-1 w-full rounded-lg border p-2 text-lime-100 outline-none"
            />
          </div>

          <div>
            <label className="text-brand-light-bg font-medium">
              Expected uplift (%)
            </label>
            <input
              type="number"
              step="1"
              max={100}
              value={uplift}
              onChange={(e) => setUplift(Number(e.target.value))}
              className="border-brand-light-lime/20 mt-1 w-full rounded-lg border p-2 text-lime-100 outline-none"
            />
          </div>
        </div>
      ) : (
        <></>
      )}

      {/* Stats */}
      <div className="mt-4 flex flex-col justify-between">
      

        <button
          className="bg-brand-navy text-brand-light-bg mt-3 w-full cursor-pointer rounded-lg py-3 font-bold"
          onClick={() => (window.location.href = "#contact")}
        >
          Get my free solar health check
        </button>

        <div className="text-brand-light-bg mt-2 text-xs">
          Assumptions: 850 kWh/kW/yr; uplift varies; price varies. Actual
          results depend on your roof.
        </div>

        <div className="mt-10 mb-3">
          <p className="text-brand-light-bg text-lg font-medium">
            Why it matters:{" "}
          </p>
          <div className="text-brand-lime flex items-center justify-between capitalize">
            <span>• more output</span>
            <span>• fewer surprises</span>
            <span>• safety checks</span>
            <span>• warranty-friendly records</span>
          </div>
        </div>

        
      </div>

      
    </div>
  );
}
