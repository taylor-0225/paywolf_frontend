import React from "react";
import { AttachMoney, Rocket, Rotate90DegreesCcw, SettingsBackupRestore, Timer, Visibility } from "@mui/icons-material";
import { calculateIncreasePercent } from "@/utils/common";

interface CardProps {
    label: string;
    number: number;
    percent: number | null;
    icon: React.ReactNode;
    views: number;
    mode: string;
}

function Card({label, number, percent, icon, views, mode}: CardProps) {
    const isPlusPercent = !percent || percent >= 0;
    return (
        <div className="relative h-[192px] w-full min-w-[235px]">
            <div className="absolute -bottom-4 w-full">
                <div className="w-10/12 mx-auto" style={{
                    borderRadius: "15px",
                    background: "#626262",
                    height: 40
                }}></div>
            </div>
            <div className="absolute top-0 w-full h-full"
                 style={{
                     borderRadius: "15px",
                     background: "linear-gradient(29deg, rgba(62, 62, 62, 0.51) -5.54%, rgba(44, 44, 44, 0.51) 62.1%, rgba(151, 151, 151, 0.51) 113.25%)",
                     backdropFilter: "blur(14px)",
                 }}>
            </div>
            <div className="absolute text-right w-full">
                <div className="w-10/12 mx-auto mt-4">
                    <div className="text-left">
                        <div className="rounded-full bg-[#403D3D] text-white px-1.5 py-1 inline-block">{icon}</div>
                    </div>
                    <div className="text-grey-100 uppercase text-lg font-bold mt-2">{label}</div>
                    <div className="flex items-center mt-2 gap-4 justify-end">
                        <div
                            className={"px-2 py-1 rounded-xl font-bold " + (isPlusPercent ? "bg-[#3FB8A983] text-success" : "bg-[#FA575764] text-[#FA5757]")}>{!percent ? "-" : (isPlusPercent ? `+${percent}%` : `${percent}%`)}</div>
                        <div
                            className="text-white font-inter font-extrabold text-5xl">{number.toLocaleString("en-US")} </div>
                    </div>
                    <div className="mt-4 text-lg text-grey-100 font-bold"><Visibility className="w-4 h-4"/> Last {mode} {views.toLocaleString("en-US")}</div>
                </div>
            </div>
        </div>
    )
}

function AdminBackground1({data, mode, setMode}: {
    data: {
        lastWeekSessions: number;
        lastWeekTotalUsers: number;
        lastWeekTotalTime: number;
        currentWeekSessions: number;
        currentWeekTotalUsers: number;
        currentWeekTotalTime: number;
    }
    mode: string,
    setMode: (mode: string) => void,
}) {

    return (
        <div className="relative rounded-3xl">
            <img
                alt="outside_logo"
                className="w-full md:h-[430px] h-[800px] object-cover rounded-3xl"
                src="/static/images/backgrounds/admin_analytics_back1.png"
            />
            <div className="absolute w-full top-0 text-white py-8 md:py-14 px-4">
                <div className="text-2xl sm:text-3xl md:text-5xl font-bold pl-4">Welcome to your Analytics</div>
                <div className="mt-6 sm:mt-10 md:mt-18 text-right mb-2">
                    <button type="button" className={"px-2 py-1 rounded-md text-sm" + (mode == "day" ? " text-white font-bold": " text-gray-400")} onClick={() => setMode("day")}>
                        Day
                    </button>
                    <button type="button" className={"px-2 py-1 rounded-md text-sm" + (mode == "week" ? " text-white font-bold": " text-gray-400")} onClick={() => setMode("week")}>
                        Week
                    </button>
                    <button type="button" className={"px-2 py-1 rounded-md text-sm" + (mode == "month" ? " text-white font-bold": " text-gray-400")} onClick={() => setMode("month")}>
                        Month
                    </button>
                    <button type="button" className={"px-2 py-1 rounded-md text-sm" + (mode == "year" ? " text-white font-bold": " text-gray-400")} onClick={() => setMode("year")}>
                        Year
                    </button>
                </div>
                <div className="flex gap-6 justify-center flex-wrap md:flex-nowrap">
                    <Card label="USER VISIT" number={data.currentWeekTotalUsers}
                          percent={calculateIncreasePercent(data.currentWeekTotalUsers, data.lastWeekTotalUsers)}
                          icon={<Rocket/>} views={data.lastWeekTotalUsers}
mode={mode}/>
                    <Card label="SESSIONS" number={data.currentWeekSessions}
                          percent={calculateIncreasePercent(data.currentWeekSessions, data.lastWeekSessions)}
                          icon={<SettingsBackupRestore/>} views={data.lastWeekSessions}
mode={mode}/>
                    <Card label="TIME ON SITE" number={data.currentWeekTotalTime}
                          percent={calculateIncreasePercent(data.currentWeekTotalTime, data.lastWeekTotalTime)}
                          icon={<Timer/>} views={data.lastWeekTotalTime}
mode={mode}/>
                </div>
            </div>
        </div>
    )
}

export default AdminBackground1;