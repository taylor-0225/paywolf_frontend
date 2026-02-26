"use client"
import React, { useEffect, useState } from "react";
import AdminBackground1 from "@/components/Admin/Background1";
import AdminBackground2 from "@/components/Admin/Background2";
import TopLocations from "@/components/Admin/TopLocations";
import UserDevices from "@/components/Admin/UserDevices";
import ReactGA from "react-ga4";
import { Apis } from "@/api";
import { toast } from "@/components/Toast";

export default function Dashboard() {
    ReactGA.initialize("G-WE1J4XS4Q4");
    const [loading, setLoading] = useState(false);
    const [mode, setMode] = useState("week");
    const [summary, setSummary] = useState({
        totalSummary: {
            totalRevenue: 0,
            totalUsers: 0,
        },
        weekSummary: {
            lastWeekSessions: 0,
            lastWeekTotalUsers: 0,
            lastWeekTotalTime: 0,
            currentWeekSessions: 0,
            currentWeekTotalUsers: 0,
            currentWeekTotalTime: 0,
        },
        locationSummary: [],
        deviceSummary: [],
    });

    useEffect(() => {
        setLoading(true);
        Apis.getAdminSummary(mode).then((res) => {
            if (res.success) {
                setSummary(res.data);
            } else {
                toast.notify(res.error_message, { type: "error" });
            }
            setLoading(false);
        });
    }, [mode]);

    return (
        <div className="flex gap-6 justify-center flex-wrap xl:flex-nowrap">
            <div className="flex-grow">
                <AdminBackground1 data={summary.weekSummary} mode={mode} setMode={setMode}/>
                <div className="mt-6">
                    <TopLocations data={summary.locationSummary}/>
                </div>
            </div>
            <div className="w-full xl:w-[380px]">
                <AdminBackground2 activeSubscriptions={summary.totalSummary.totalRevenue} totalUsers={summary.totalSummary.totalUsers}/>
                <div className="mt-6">
                    <UserDevices data={summary.deviceSummary}/>
                </div>
            </div>
        </div>);
}