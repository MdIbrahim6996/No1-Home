type Props = {
    isOpen: boolean;
    onClose: () => void;
};

export default function Modal({ isOpen, onClose }: Props) {
    if (!isOpen) return null;

    return (
        <div className="absolute inset-0 z-50 flex justify-center bg-black/40">
            {/* Modal Box */}
            <div className="text-brand-light-lime relative mt-[10%] h-fit w-full max-w-3xl rounded-lg bg-emerald-900 p-6 shadow-lg">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="text-brand-deep-navy font-spaceGrotesk bg-brand-lime absolute top-3 right-3 cursor-pointer rounded-full px-10 py-1 text-sm font-semibold"
                >
                    Close
                </button>
                <div className="mb-10">
                    <p className="font-montserrat text-4xl font-semibold">
                        25 Points Checklist
                    </p>
                </div>
                <div className="grid grid-cols-3 gap-5">
                    <div>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                    </div>
                    <div>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                    </div>
                    <div>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                    </div>
                    <div>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                    </div>
                    <div>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                        <p>Lorem ipsum dolor sit amet.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
