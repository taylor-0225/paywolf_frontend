"use client";
import React, { useEffect, useState } from "react";
import DashboardBackground1 from "@/components/Dashboard/Background1";
import DashboardBackground2 from "@/components/Dashboard/Background2";
import RecentResults from "@/components/Dashboard/RecentResults";
import { Apis } from "@/api";
import { toast } from "@/components/Toast";
import { useAuthContext } from "@/auth/context";
import WelcomeDlg from "@/components/Dashboard/WelcomeDlg";

export default function Dashboard() {
    const {user} = useAuthContext();
    const [loading, setLoading] = useState(false);
    const [summary, setSummary] = useState({
        totalCredits: 0,
        totalGeneratedCredits: 0,
        thisMonthGeneratedCredits: 0,
        recentScrapes: [],
    });
    const [isFirstLoad, setIsFirstLoad] = useState(false);

    useEffect(() => {
        setLoading(true);
        const firstLoad = localStorage.getItem("is_first_load");
        if (!firstLoad) {
            setIsFirstLoad(true);
        }

        Apis.getDashboardSummary().then((res) => {
            if (res.success) {
                setSummary(res.data);
            } else {
                toast.notify(res.error_message, {type: 'error'})
                setLoading(false);
            }
        }).catch((error: any) => {
            setLoading(false);
        })
    }, []);

    return (<div className="">
        <div className="flex gap-6 flex-wrap lg:flex-nowrap justify-center">
            <div className="flex-grow">
                <DashboardBackground1 name={user?.firstName ?? ""} totalCreditsPerMonth={summary.totalCredits}
                                      totalGeneratedCredits={summary.totalGeneratedCredits}/>
            </div>
            <div className="sm:w-[350px] w-full">
                <DashboardBackground2 used={summary.totalGeneratedCredits} total={Number(summary.totalCredits) + Number(summary.totalGeneratedCredits)}/>
            </div>
        </div>
        <div className="mt-6">
            <RecentResults scraps={summary.recentScrapes}/>
        </div>
        {
            isFirstLoad &&
            <WelcomeDlg name={user?.firstName ?? ""} onClose={() => {
                localStorage.setItem("is_first_load", "n");
                setIsFirstLoad(false)
            }} />
        }
    </div>);
}