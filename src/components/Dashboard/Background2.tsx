"use client";
import React from "react";
import UsedPie from "@/components/Dashboard/UsedPie";
import { useRouter } from "next/navigation";

interface Props {
    used: number;
    total: number;
}

function DashboardBackground2({used, total}: Props) {
    const router = useRouter();
    const usedPercentage = total < 0 ? 0 : Math.floor(used * 100 / total);
    const usedData = [
        {
            name: "Used",
            value: usedPercentage,
            color: "white",
        }, {
            name: "Unused",
            value: (100 - usedPercentage),
            color: "#4F4F4F"
        }
    ];
    return (
        <div className="relative rounded-3xl text-center">
            <div
                className="h-[500px] object-cover rounded-3xl"
                style={{ background: "linear-gradient(20deg, #9BB210, #000000)" }}
            />
            <div className="absolute w-full top-0 text-white py-8">
                <div className="title2 mb-2">Credited Used</div>
                <UsedPie data={usedData}/>
                <div className="font-bold text-4xl font-inter">{used.toLocaleString("en-US")}</div>
                <div className="text-lg font-bold mt-1">You reached {used.toLocaleString("en-US")} from {total < 0 ? "Unlimited" : total.toLocaleString("en-US")}</div>
                <button className="bg-white text-black-100 text-lg py-2 px-8 rounded-md font-bold mt-6" onClick={() => router.replace("/dashboard/results")}>Show All Result</button>
            </div>
        </div>
    )
}

export default DashboardBackground2;