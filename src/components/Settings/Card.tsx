import MasterCard from "@/assets/svg/mastercard.svg";

export default function Card() {
    return (
        <div className="rounded-2xl bg-primary-purple-50 py-4 px-6 min-w-[270px]">
            <div className="flex justify-between items-center">
                <div className="text-md font-bold font-inter">
                    ByeWind<span className="rounded-full py-1 px-2 ml-2 bg-[#DEF8EE] text-[#4AA785] font-medium text-sm">active</span>
                </div>
                <button className="bg-black-5 px-3 py-1 rounded-xl font-inter text-md">Edit</button>
            </div>
            <div className="mt-2 text-md font-bold font-inter">
                ... 4698
            </div>
            <div className="mt-2 flex justify-between items-center">
                <div className="text-md font-inter text-black-40">
                    Exp 06/25
                </div>
                <div>
                    <MasterCard className="h-10 w-10"/>
                </div>
            </div>
        </div>
    )
}