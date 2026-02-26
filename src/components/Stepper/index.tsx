interface Props {
    step: number;
    label: string;
}

function Stepper({step, label}: Props) {
    const steps = [0, 1, 2];
    return (
        <div className="text-center">
            <div className="flex gap-2 max-w-[380px] mx-auto">
                {
                    steps.map((s) => (
                        <div key={s} className={"h-1 w-full rounded-full " + (s < step ? "bg-green-500": "bg-gray-400")}></div>
                    ))
                }
            </div>
            <div className="text-gray-400 mt-2 text-sm">{label}</div>
        </div>
    )
}

export default Stepper;