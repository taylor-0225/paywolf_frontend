import React from "react";
import { Visibility } from "@mui/icons-material";

interface Props {
    percent: number | null;
    amount: number;
}
function TotalCustomer({percent, amount}: Props) {
    const isPlusPercent = !percent || percent >= 0;
    return (
        <div className="relative rounded-3xl text-center h-full">
            <img
                alt="outside_logo"
                className="w-full h-full object-cover rounded-3xl"
                src="/static/images/backgrounds/admin_customer_back.png"
            />
            <div className="absolute text-right w-full top-0 h-full flex items-center justify-center">
                <div className="text-center">
                    <div className="title2 text-white">Total Customer</div>
                    <div className="text-white font-inter font-extrabold xl:text-6xl text-5xl mt-2">{amount.toLocaleString("en-US")} </div>
                    <div className="mt-4 text-lg text-grey-100 font-bold">
                        <span className={"px-2 py-1 rounded-lg title3 mr-1 " + (isPlusPercent ? "bg-[#3FB8A983] text-success" : "bg-[#FA575764] text-[#FA5757]")}>{ !percent ? "-" : (isPlusPercent ? `+{percent}%` : `{percent}%`)}</span> from last year</div>
                </div>
            </div>
        </div>
    )
}

export default TotalCustomer;