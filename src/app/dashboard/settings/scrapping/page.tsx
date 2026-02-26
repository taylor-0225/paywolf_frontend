"use client"
import React, {useEffect, useState} from "react";
import {CircularProgress, Switch} from "@mui/material";
import {Apis} from "@/api";
import {toast} from "@/components/Toast";
import {LinkedIn} from "@mui/icons-material";
import {LINKEDIN_CLIENT_ID, LINKEDIN_REDIRECT_URI} from "@/config";
import {useAuthContext} from "@/auth/context";

export default function ScrappingSetting() {
    const { user } = useAuthContext();
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(false);
    const [settings, setSettings] = useState<{[key: string]: boolean}>({});
    useEffect(() => {
        setLoading(true);
        Apis.getScrapeSettings().then((res) => {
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
        const res = await Apis.setScrapeSettings({ key, active });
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
            <label className="text-4xl font-bold">Social Platforms</label>
            <div className="mt-6 font-bold text-xl">
                <div className="grid grid-cols-4 py-3">
                    <div className="col-span-2"></div>
                    <div className="col-span-2 text-center sm:text-xl text-md">Active</div>
                </div>
                <div className="grid grid-cols-4 border-b-[0.5px] border-[#E6E6E6] py-3">
                    <div className="col-span-2 py-3">LinkedIn</div>
                    <div className="col-span-2 text-center">
                        <div className="flex flex-wrap items-center sm:gap-8 gap-4 justify-center">
                            <div>
                                <LinkedIn fontSize="large" color={settings["linkedIn"] ? "primary" : "inherit"} />
                                {settings["linkedIn"] ? <div className="text-[#1976d2] text-sm">Activated</div> : <div className="text-red text-sm">Deactivated</div>}
                            </div>

                            <div className="text-center">
                                <button
                                    type="button"
                                    className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 rounded-3xl title3 sm:px-12 px-4 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                                    onClick={() => {
                                        window.open(`https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${LINKEDIN_CLIENT_ID}&redirect_uri=${LINKEDIN_REDIRECT_URI}&scope=openid%2Cprofile%2Cw_member_social%2Cemail&state=${user?.id}`, "_top");
                                    }}
                                >
                                    {
                                        settings["linkedIn"] ? "Reactivate" : "Activate"
                                    }
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}