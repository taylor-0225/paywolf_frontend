import React from "react";
import { Visibility } from "@mui/icons-material";

interface Props {
    percent: number | null;
    amount: number;
    mode: string;
}
function SalesTotalEarning({percent, amount, mode}: Props) {
    const isPlusPercent = !percent || percent >= 0;
    return (
        <div className="relative rounded-3xl text-center">
            <img
                alt="outside_logo"
                className="w-full h-[274px] object-cover rounded-3xl"
                src="/static/images/backgrounds/admin_sales_back3.png"
            />
            <div className="absolute text-right w-full top-0">
                <div className="w-10/12 mx-auto mt-4">
                    <div className="text-grey-100 uppercase text-lg font-bold mt-32">Total Earning</div>
                    <div className="text-white font-inter font-extrabold text-5xl mt-2">${amount.toLocaleString("en-US")} </div>
                    <div className="mt-4 text-lg text-grey-100 font-bold">
                        <span className={"px-2 py-1 rounded-lg font-bold mr-1 " + (isPlusPercent ? "bg-[#3FB8A983] text-success" : "bg-[#FA575764] text-[#FA5757]")}>{ !percent ? "-" : (isPlusPercent ? `+${percent}%` : `${percent}%`)}</span> from last {mode}</div>
                </div>
            </div>
        </div>
    )
}

export default SalesTotalEarning;