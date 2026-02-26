"use client"
import React, {useEffect, useState} from "react";
import { Switch } from "@mui/material";
import {Apis} from "@/api";
import {toast} from "@/components/Toast";

export default function NotificationSettings() {
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(false);
    const [settings, setSettings] = useState<{[key: string]: boolean}>({});
    useEffect(() => {
        setLoading(true);
        Apis.getNotificationSettings().then((res) => {
            if (res.success) {
                setSettings(res.data);
            } else {
                toast.notify(res.error_message, { type: "error" });
            }
            setLoading(false);
        });
    }, []);

    const onChangeSetting = async (key: string, active: boolean) => {
        setSettings({...settings, [key]: active});
        setSaving(true);
        const res = await Apis.setNotificationSettings({ key, active });
        if (!res.success) {
            toast.notify(res.error_message, { type: "error" });
            setSettings({...settings, [key]: !active});
        } else {
            toast.notify("Settings updated successfully!");
        }
        setSaving(false);
    }

    return (
        <div className="text-black-100">
            <label className="text-4xl font-bold">Notification</label>
            <div className="mt-6 font-bold text-xl">
                <div className="grid grid-cols-6 py-3">
                    <div className="col-span-4"></div>
                    <div className="col-span-1 text-center sm:text-xl text-md">Email</div>
                    <div className="col-span-1 text-center sm:text-xl text-md">Browser</div>
                </div>
                <div className="grid grid-cols-6 border-b-[0.5px] border-[#E6E6E6] py-3">
                    <div className="col-span-4">Purchases</div>
                    <div className="col-span-1 text-center"><Switch checked={settings["email_purchase"] ?? true} onChange={(event) => onChangeSetting("email_purchase", event.target.checked)}/></div>
                    <div className="col-span-1 text-center"><Switch checked={settings["browser_purchase"] ?? true} onChange={(event) => onChangeSetting("browser_purchase", event.target.checked)}/></div>
                </div>
                <div className="grid grid-cols-6 border-b-[0.5px] border-[#E6E6E6] py-3">
                    <div className="col-span-4">Recurring payments</div>
                    <div className="col-span-1 text-center"><Switch checked={settings["email_recurring"] ?? true} onChange={(event) => onChangeSetting("email_recurring", event.target.checked)}/></div>
                    <div className="col-span-1 text-center"><Switch checked={settings["browser_recurring"] ?? true} onChange={(event) => onChangeSetting("browser_recurring", event.target.checked)}/></div>
                </div>
                <div className="grid grid-cols-6 border-b-[0.5px] border-[#E6E6E6] py-3">
                    <div className="col-span-4">Personalized product announcements</div>
                    <div className="col-span-1 text-center"><Switch checked={settings["email_product"] ?? true} onChange={(event) => onChangeSetting("email_product", event.target.checked)}/></div>
                    <div className="col-span-1 text-center"><Switch checked={settings["browser_product"] ?? true} onChange={(event) => onChangeSetting("browser_product", event.target.checked)}/></div>
                </div>
                <div className="grid grid-cols-6 border-b-[0.5px] border-[#E6E6E6] py-3">
                    <div className="col-span-4">Comments</div>
                    <div className="col-span-1 text-center"><Switch checked={settings["email_comments"] ?? true} onChange={(event) => onChangeSetting("email_comments", event.target.checked)}/></div>
                    <div className="col-span-1 text-center"><Switch checked={settings["browser_comments"] ?? true} onChange={(event) => onChangeSetting("browser_comments", event.target.checked)}/></div>
                </div>
                <div className="grid grid-cols-6 border-b-[0.5px] border-[#E6E6E6] py-3">
                    <div className="col-span-4">Market Newsletter</div>
                    <div className="col-span-1 text-center"><Switch checked={settings["email_news"] ?? true} onChange={(event) => onChangeSetting("email_news", event.target.checked)}/></div>
                    <div className="col-span-1 text-center"><Switch checked={settings["browser_news"] ?? true} onChange={(event) => onChangeSetting("browser_news", event.target.checked)}/></div>
                </div>
            </div>
        </div>
    );
}