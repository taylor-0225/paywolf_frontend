"use client";
import React, { useState } from "react";
import {AdminBillingHistory} from "@/components/Settings/BillingHistory";

export default function Billing() {
    const [historyMode, setHistoryMode] = useState("month");

    return (
        <div className="">
            <label className="text-4xl font-bold">Billing</label>
            <div className="rounded-2xl bg-primary-light sm:p-6 mt-6 p-4">
                <div className="flex items-center justify-between">
                    <label className="text-xl font-bold text-black-100">Billing History</label>
                    <div>
                        <button type="button" className={"px-2 py-1 rounded-md text-sm" + (historyMode == "month" ? " text-black-100 font-bold": " text-black-40")} onClick={() => setHistoryMode("month")}>
                            Month
                        </button>
                        <button type="button" className={"px-2 py-1 rounded-md text-sm" + (historyMode == "year" ? " text-black-100 font-bold": " text-black-40")} onClick={() => setHistoryMode("year")}>
                            Year
                        </button>
                        <button type="button" className={"px-2 py-1 rounded-md text-sm" + (historyMode == "all" ? " text-black-100 font-bold": " text-black-40")} onClick={() => setHistoryMode("all")}>
                            All Time
                        </button>
                    </div>
                </div>
                <div className="mt-4">
                    <AdminBillingHistory mode={historyMode} />
                </div>
            </div>
        </div>
    );
}