"use client";
import React, {useEffect, useState} from "react";
import {Add} from "@mui/icons-material";
import BillingAddress from "@/components/Settings/BillingAddress";
import {BillingHistory} from "@/components/Settings/BillingHistory";
import AddBillingAddressDlg from "@/components/Settings/AddBillingAddressDlg";
import {toast} from "@/components/Toast";
import {Apis} from "@/api";
import {useAuthContext} from "@/auth/context";
import {BillingAddressType, CustomerType} from "@/types";
import UpdateBillingAddressDlg from "@/components/Settings/UpdateBillingAddressDlg";

export default function Billing() {
    const { user } = useAuthContext();
    const [saving, setSaving] = useState(false);
    // const [isCredit, setIsCredit] = useState(true);
    const [billingAddresses, setBillingAddresses] = useState([]);
    const [historyMode, setHistoryMode] = useState("month");
    const [openAddDlg, setOpenAddDlg] = useState(false);
    const [editAddress, setEditAddress] = useState<BillingAddressType | null>(null);
    const [refresh, setRefresh] = useState(false);

    useEffect(() => {
        Apis.getBillingAddresses().then(res => {
            if (res.success) {
                setBillingAddresses(res.data);
            } else {
                toast.notify(res.error_message, { type: "error" });
            }
        })
    }, [refresh]);

    return (
        <div className="">
            <label className="text-4xl font-bold">Billing</label>
            {/*<div className="rounded-2xl bg-primary-light p-6 mt-6">*/}
            {/*    <div className="flex items-center justify-between">*/}
            {/*        <label className="text-xl font-bold text-black-100">Payment Methods</label>*/}
            {/*        <div className="font-inter">*/}
            {/*            <button type="button" className={"px-2 py-1 rounded-md text-sm" + (isCredit ? " text-black-100 font-bold": " text-black-40")}>*/}
            {/*                Credit / Debit Card*/}
            {/*            </button>*/}
            {/*            <button type="button" className={"px-2 py-1 rounded-md text-sm ml-2" + (isCredit ? " text-black-40": " text-black-100 font-bold")}>*/}
            {/*                Paypal*/}
            {/*            </button>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*    <div className="overflow-x-auto flex mt-4 gap-4 pb-2">*/}
            {/*        <Card />*/}
            {/*        <Card />*/}
            {/*        <Card />*/}
            {/*        <Card />*/}
            {/*    </div>*/}
            {/*    <div className="mt-4">*/}
            {/*        <button className="w-full py-6 text-lg font-inter rounded-3xl" style={{ border: "1px dashed var(--black-20, rgba(28, 28, 28, 0.20))" }}>*/}
            {/*            <Add className="mb-1" /> Add Card*/}
            {/*        </button>*/}
            {/*    </div>*/}
            {/*</div>*/}
            <div className="rounded-2xl bg-primary-light p-6 mt-6">
                <label className="text-xl font-bold text-black-100">Billing Address</label>
                <div className="overflow-x-auto flex mt-4 gap-2 pb-2">
                    {
                        billingAddresses.map((b, index) => <BillingAddress key={index} isIndividual={user?.customerType == CustomerType.Individual} data={b} onEdit={() => setEditAddress(b)} />)
                    }
                    <button className="min-w-[270px] rounded-3xl text-lg font-inter" style={{ border: "1px dashed var(--black-20, rgba(28, 28, 28, 0.20))" }} onClick={() => setOpenAddDlg(true)}>
                        <Add className="mb-1" />Add Address
                    </button>
                </div>
            </div>
            <div className="rounded-2xl bg-primary-light p-6 mt-6">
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
                    <BillingHistory mode={historyMode} />
                </div>
            </div>
            {/*<div className="flex gap-4 mt-6 sm:justify-end sm:text-right sm:flex-nowrap flex-wrap justify-center">*/}
            {/*    <button*/}
            {/*        type="button"*/}
            {/*        className="flex items-center justify-center text-bluedeep hover:bg-gray-100 focus:ring-2 focus:outline-none focus:ring-blue-300 title3 rounded-xl px-16 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"*/}
            {/*        onClick={() => {}}*/}
            {/*    >*/}
            {/*        Cancel*/}
            {/*    </button>*/}
            {/*    <button*/}
            {/*        type="submit"*/}
            {/*        className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 rounded-3xl title3 px-16 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"*/}
            {/*    >*/}
            {/*        {saving ? (*/}
            {/*            <CircularProgress*/}
            {/*                size={24}*/}
            {/*                disableShrink*/}
            {/*                sx={{color: "white"}}*/}
            {/*            />*/}
            {/*        ) : (*/}
            {/*            "Save"*/}
            {/*        )}*/}
            {/*    </button>*/}
            {/*</div>*/}
            {
                openAddDlg && <AddBillingAddressDlg onClose={(r) => {
                    if (r) {
                        setRefresh(!refresh);
                    }
                    setOpenAddDlg(false);
                }} />
            }
            {
                editAddress && <UpdateBillingAddressDlg address={editAddress} onClose={(r) => {
                    if (r) {
                        setRefresh(!refresh);
                    }
                    setEditAddress(null);
                }} />
            }
        </div>
    );
}