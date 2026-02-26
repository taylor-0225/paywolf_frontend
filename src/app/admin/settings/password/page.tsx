"use client";
import React, { FormEvent, useState } from "react";
import TextInput from "@/components/TextInput";
import { CircularProgress } from "@mui/material";
import { toast } from "@/components/Toast";
import { Apis } from "@/api";

export default function Password() {
    const [oldPassword, setOldPassword] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [saving, setSaving] = useState(false);

    const onReset = async (event: FormEvent) => {
        event.preventDefault();
        if (password != confirmPassword) {
            toast.notify("Please input same confirm password", { type: "error" });
            return;
        }

        setSaving(true);

        const res = await Apis.changePassword(oldPassword, password);
        if (res.success) {
            toast.notify("Password updated successfully");
        } else {
            toast.notify(res.error_message, { type: "error" });
        }
        setSaving(false);
    }

    return (
        <div className="text-black-100">
            <label className="text-2xl sm:text-4xl font-bold">Change Password</label>
            <div className="mt-10">
                <form onSubmit={onReset}>
                    <div>
                        <TextInput label="Old Password" value={oldPassword}
onChange={setOldPassword} placeholder={"Old Password"}
                                   id="old-password" type="password"
required />
                    </div>
                    <div className="mt-4">
                        <TextInput label="New Password" value={password}
onChange={setPassword} placeholder={"New Password"}
                                   id="password" type="password"
required />
                    </div>
                    <div className="mt-4">
                        <TextInput label="New Password Confirmation" value={confirmPassword}
onChange={setConfirmPassword} placeholder={"New Password Confirmation"}
                                   id="password-confirm" type="password"
required />
                    </div>
                    <div className="flex gap-4 mt-6 sm:justify-end sm:text-right sm:flex-nowrap flex-wrap justify-center">
                        <button
                            type="button"
                            className="flex items-center justify-center text-bluedeep hover:bg-gray-100 focus:ring-2 focus:outline-none focus:ring-blue-300 title3 rounded-xl px-16 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                            onClick={() => {}}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 rounded-3xl title3 px-16 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                        >
                            {saving ? (
                                <CircularProgress
                                    size={24}
                                    disableShrink
                                    sx={{color: "white"}}
                                />
                            ) : (
                                "Save"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}