const NewCard = ({
    itemNo,
    title,
    icon,
}: {
    itemNo: number;
    title: string;
    icon: React.ReactNode;
}) => {
    return (
        <div className="card text-brand-light-bg font-inter bg-brand-charcoal/15 flex w-full flex-col justify-between rounded-md p-5 text-lg backdrop-blur-sm">
            <p className="font-spaceGrotesk text-5xl font-bold md:text-3xl">
                {itemNo}.
            </p>
            <div className="mt-20">
                {icon}
                <div className="flex h-26 items-end">
                    <p className="font-raleway text-brand-lime text-2xl leading-5 font-semibold md:text-xl">
                        {title}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default NewCard;
