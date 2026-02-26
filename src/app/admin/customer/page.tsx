"use client";
import React, { useEffect, useMemo, useState } from "react";
import { AddCircleOutlined } from "@mui/icons-material";
import TotalCustomer from "@/components/Admin/customer/TotalCustomer";
import CustomersList from "@/components/Admin/customer/CustomersList";
import CustomerGrowth from "@/components/Admin/customer/CustomerGrowth";
import AddCustomerDlg from "@/components/Admin/customer/AddCustomerDlg";
import { Apis } from "@/api";
import { toast } from "@/components/Toast";
import { calculateIncreasePercent } from "@/utils/common";
import moment from "moment";

interface monthlySummaryInfo {
    users: number;
    date: string;
}

interface CustomerSummaryInfo {
    totalCustomers: number;
    lastYearCustomers: number;
    lastYearMonthlyCustomers: Array<monthlySummaryInfo>;
    thisYearMonthlyCustomers: Array<monthlySummaryInfo>;
    monthDuration: number;
}

export default function Customers() {
    const [openDlg, setOpenDlg] = useState(false);
    const [refresh, setRefresh] = useState(false);
    const [summary, setSummary] = useState<CustomerSummaryInfo>({
        totalCustomers: 0,
        lastYearCustomers: 0,
        lastYearMonthlyCustomers: [],
        thisYearMonthlyCustomers: [],
        monthDuration: 0,
    });

    useEffect(() => {
         Apis.getCustomerSummary().then(res => {
            if (res.success) {
                setSummary(res.data);
            } else {
                toast.notify(res.error_message, { type: "error" });
            }
        })
    }, [refresh]);

    const customerGrowthData = useMemo(() => {
        const ret = [];
        for (let i = 0; i < summary.monthDuration; i++) {
            const xDate = moment().subtract(summary.monthDuration - i - 1, "months").format("MMM");
            const lastYearSummary = summary.lastYearMonthlyCustomers.find(i => i.date == xDate);
            const thisYearSummary = summary.thisYearMonthlyCustomers.find(i => i.date == xDate);
            ret.push({
                x: xDate,
                LastYear: lastYearSummary?.users ?? 0,
                ThisYear: thisYearSummary?.users ?? 0,
            })
        }
        return ret;
    }, [summary]);

    return (
        <div>
            <div className="flex gap-6 xl:flex-nowrap flex-wrap">
                <div className="flex-grow">
                    <div className="flex justify-between items-center mb-6">
                        <label className="text-2xl sm:text-3xl md:text-5xl font-bold">Customers</label>
                        <button className="bg-black-100 py-2 px-8 text-white rounded-2xl headline flex items-center"
                                onClick={() => setOpenDlg(true)}>
                            <AddCircleOutlined className="mr-1"/><span>Add Customer</span>
                        </button>
                    </div>
                    <div className="w-full">
                        <CustomerGrowth data={customerGrowthData}/>
                    </div>
                </div>
                <div className="xl:w-[360px] w-full">
                    <TotalCustomer amount={summary.totalCustomers} percent={calculateIncreasePercent(summary.totalCustomers, summary.lastYearCustomers)}/>
                </div>
            </div>
            <div className="mt-8">
                <CustomersList reload={refresh} />
            </div>
            {
                openDlg &&
                <AddCustomerDlg onClose={(r) => {
                    setOpenDlg(false);
                    if(r) {
                        setRefresh(!refresh);
                    }
                }} />
            }
        </div>
    )
}