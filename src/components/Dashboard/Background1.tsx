import React from "react";
import { AttachMoney, Visibility } from "@mui/icons-material";

interface CardProps {
    label: string;
    number: number;
    caption?: string;
    icon: React.ReactNode;
}

function Card({label, number, caption, icon}: CardProps) {
    return (
        <div className="relative min-w-[260px] h-[192px] w-full md:w-1/2">
            <div className="absolute -bottom-2 w-full">
                <div className="w-10/12 mx-auto"
                     style={{borderRadius: "15px", background: "#626262", height: 40}}></div>
            </div>
            <div className="absolute top-0 w-full h-full"
                 style={{borderRadius: "15px", background: "linear-gradient(2deg, #000 0%, #3E3E3E 100%)"}}>
            </div>
            <div className="absolute text-right w-full">
                <div className="w-10/12 mx-auto">
                    <div className="font-quicksand font-bold text-xl mt-8 flex justify-between items-center">
                        <div className="rounded-full bg-[#403D3D] text-white px-1.5 py-1">{icon}</div>
                        <label className="text-[#B8B8B8] uppercase">{label}</label>
                    </div>
                    <div
                        className="text-white font-inter font-extrabold text-5xl">{number < 0 ? "Unlimited": number.toLocaleString("en-US")}</div>
                    { caption && <div className="title3 mt-2">{caption}</div>}
                </div>
            </div>
        </div>
    )
}

function DashboardBackground1({name, totalCreditsPerMonth, totalGeneratedCredits}: {
    name: string,
    totalCreditsPerMonth: number,
    totalGeneratedCredits: number
}) {
    return (
        <div className="rounded-3xl w-full h-[600px] md:h-[500px] object-cover " style={{ background: "linear-gradient(100deg, #000 31.35%, #1C1C1C 83.98%, #000 98.28%)" }}>
            <div className="w-full top-0 text-white px-4 py-6 md:py-12 md:px-10">
                <div className="title3 md:title2">Dashboard Overview</div>
                <div className="h3 sm:h2 md:h1 mt-2">Hello {name} 👋</div>
                <div className="flex gap-8 mt-8 md:mt-20 flex-wrap md:flex-nowrap">
                    <Card label="TOTAL CREDITS" number={totalCreditsPerMonth} icon={<AttachMoney/>}/>
                    <Card label="TOTAL LEADS Generated" number={totalGeneratedCredits}
caption="All Time"
                          icon={<Visibility/>}/>
                </div>
            </div>
        </div>
    )
}

export default DashboardBackground1;