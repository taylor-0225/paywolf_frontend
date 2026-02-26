"use client";
import React, { useEffect, useState } from "react";
import { FileOpen } from "@mui/icons-material";
import SalesTotalEarning from "@/components/Admin/Sales/TotalEarning";
import LatestTransactions from "@/components/Admin/Sales/LatestTransactions";
import SalesHistory from "@/components/Admin/Sales/SalesHistory";
import OverallSales from "@/components/Admin/Sales/OverallSales";
import { Apis } from "@/api";
import { toast } from "@/components/Toast";
import { calculateIncreasePercent, downloadXlsx } from "@/utils/common";
import {InvoiceState} from "@/types";

interface CardProps {
    label: string;
    value: number | null;
    amount: number;
    center?: boolean;
    isCurrency?: boolean;
    mode: string;
}

function SalesCard({label, value, amount, center, isCurrency, mode}: CardProps) {
    const isPlusPercent = !value || value >= 0;
    return (
        <div className="relative rounded-3xl text-center w-full">
            <img
                alt="outside_logo"
                className="w-full h-[180px] object-cover rounded-3xl"
                src={center ? "/static/images/backgrounds/admin_sales_back1.png" : "/static/images/backgrounds/admin_sales_back2.png"}
            />
            <div className="absolute text-right w-full top-0">
                <div className="w-10/12 mx-auto mt-8">
                    <div className="text-grey-100 uppercase text-lg font-bold">{label}</div>
                    <div
                        className="text-white font-inter font-extrabold text-5xl mt-2">{isCurrency && "$"}{amount.toLocaleString("en-US")} </div>
                    <div className="mt-4 text-lg text-grey-100 font-bold">
                        <span
                            className={"px-2 py-1 rounded-lg font-bold mr-1 " + (isPlusPercent ? "bg-[#3FB8A983] text-success" : "bg-[#FA575764] text-[#FA5757]")}>{!value ? "-" : (isPlusPercent ? `+${value}%` : `${value}%`)}</span> from
                        last {mode}
                    </div>
                </div>
            </div>
        </div>
    )
}

interface CustomerSummaryInfo {
    totalOrder: number;
    lastWeekOrder: number;
    totalSummary: Array<{ status: string, total: number }>;
    lastWeekSummary: Array<{ status: string, total: number }>;
    salesData: Array<{ sort: string, sales: number, orders: number }>;
}

export default function Sales() {
    const [mode, setMode] = useState("week");
    const [summary, setSummary] = useState<CustomerSummaryInfo>({
        totalOrder: 0,
        totalSummary: [],
        lastWeekOrder: 0,
        lastWeekSummary: [],
        salesData: [],
    });

    useEffect(() => {
        Apis.getSalesSummary(mode).then(res => {
            if (res.success) {
                setSummary(res.data);
            } else {
                toast.notify(res.error_message, {type: "error"});
            }
        })
    }, [mode]);

    const onExport = async () => {
        const res = await Apis.getDownloadSalesHistoryFile();
        if (res.success) {
            downloadXlsx(res.data, `sales_${Date.now()}.xlsx`);
        } else {
            toast.notify(res.error_message, {type: "error"});
        }
    }

    let totalRevenue = 0;
    let totalPayout = 0;
    for (const record of summary.totalSummary) {
        if (record.status == InvoiceState.Paid) {
            totalRevenue += record.total;
        } else if (record.status == InvoiceState.Canceled) {
            totalPayout += record.total;
        }
    }

    let lastWeekRevenue = 0;
    let lastWeekPayout = 0;
    for (const record of summary.lastWeekSummary) {
        if (record.status == InvoiceState.Paid) {
            lastWeekRevenue += record.total;
        } else if (record.status == InvoiceState.Canceled) {
            lastWeekPayout += record.total;
        }
    }

    const totalEarning = totalRevenue - totalPayout;
    const lastMonthEarning = lastWeekRevenue - lastWeekPayout;

    return (
        <div>
            <div className="flex gap-6 xl:flex-nowrap flex-wrap justify-center">
                <div className="flex-grow">
                    <div className="flex justify-between items-center mb-6">
                        <label className="text-2xl sm:text-3xl md:text-5xl font-bold">Sales Dashboard</label>
                        <button
                            className="bg-black-100 py-2 md:px-8 px-2 text-white rounded-2xl headline flex items-center"
                            onClick={onExport}><FileOpen className="mr-1"/><span>Export</span></button>
                    </div>
                    <div className="mt-2 mb-2 text-right">
                        <button type="button" className={"px-2 py-1 rounded-md text-sm" + (mode == "day" ? " text-black-100 font-bold": " text-black-40")} onClick={() => setMode("day")}>
                            Day
                        </button>
                        <button type="button" className={"px-2 py-1 rounded-md text-sm" + (mode == "week" ? " text-black-100 font-bold": " text-black-40")} onClick={() => setMode("week")}>
                            Week
                        </button>
                        <button type="button" className={"px-2 py-1 rounded-md text-sm" + (mode == "month" ? " text-black-100 font-bold": " text-black-40")} onClick={() => setMode("month")}>
                            Month
                        </button>
                        <button type="button" className={"px-2 py-1 rounded-md text-sm" + (mode == "year" ? " text-black-100 font-bold": " text-black-40")} onClick={() => setMode("year")}>
                            Year
                        </button>
                    </div>
                    <div className="flex gap-4 md:flex-nowrap flex-wrap justify-center">
                        <SalesCard label="TODAY REVENUE" amount={totalRevenue}
                                   value={calculateIncreasePercent(totalRevenue, lastWeekRevenue)} isCurrency
mode={mode}/>
                        <SalesCard center label="TODAY ORDER"
amount={summary.totalOrder}
                                   value={calculateIncreasePercent(summary.totalOrder, summary.lastWeekOrder)} mode={mode}/>
                        <SalesCard label="TODAY PAYOUT" amount={totalPayout}
                                   value={calculateIncreasePercent(totalPayout, totalPayout)} isCurrency
mode={mode}/>
                    </div>
                </div>
                <div className="">
                    <SalesTotalEarning amount={totalEarning}
                                       percent={calculateIncreasePercent(totalEarning, lastMonthEarning)} mode={mode}/>
                </div>
            </div>
            <div className="flex gap-6 mt-8 xl:flex-nowrap flex-wrap">
                <div className="w-full overflow-x-auto">
                    <div>
                        <OverallSales data={summary.salesData} mode={mode}/>
                    </div>
                    <div className="mt-4">
                        <LatestTransactions/>
                    </div>
                </div>
                <div className="w-full xl:w-[320px]">
                    <SalesHistory/>
                </div>
            </div>
        </div>
    )
}