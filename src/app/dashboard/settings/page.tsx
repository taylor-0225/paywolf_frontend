"use client";
import React, {FormEvent, useEffect, useState} from "react";
import {ErrorOutline} from "@mui/icons-material";
import {CircularProgress, FormControlLabel, Switch} from "@mui/material";
import TextInput2 from "@/components/TextInput/TextInput2";
import CountrySelect2 from "@/components/Settings/CountrySelect2";
import LanguageSelect from "@/components/Settings/LanguageSelect";
import {Apis} from "@/api";
import {CustomerType, User} from "@/types";
import {toast} from "@/components/Toast";
import {useAuthContext} from "@/auth/context";
import MuiPhoneNumber from "material-ui-phone-number";

export default function Profile() {
    const { user } = useAuthContext();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phone, setPhone] = useState("");
    const [vatId, setVatID] = useState("");
    const [company, setCompany] = useState("");
    const [companySite, setCompanySite] = useState("");
    const [country, setCountry] = useState("US");
    const [language, setLanguage] = useState("en");
    const [customerType, setCustomerType] = useState(CustomerType.Individual);
    const [isActive, setIsActive] = useState(false);
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        Apis.getProfile().then((res) => {
            if (res.success) {
                const user = res.data as User;
                setFirstName(user.firstName ?? "");
                setLastName(user.lastName ?? "");
                setPhone(user.phone);
                setVatID(user.vatId ?? "");
                setCompany(user.company ?? "");
                setCompanySite(user.companySite ?? "");
                setCountry(user.country);
                setLanguage(user.language);
                setIsActive(user.isActive);
                setCustomerType(user.customerType);
            } else {
                toast.notify(res.error_message, { type: "error" });
            }
            setLoading(false);
        });
    }, []);

    const onSave = async (event: FormEvent) => {
        event.preventDefault();

        setSaving(true);
        let payload: any = {
            firstName,
            lastName,
            country,
            language,
            isActive
        }

        if (phone) {
            payload = {...payload, phone };
        }
        if (vatId) {
            payload = {...payload, vatId };
        }
        if (company) {
            payload = {...payload, company };
        }
        if (companySite) {
            payload = {...payload, companySite };
        }

        const res = await Apis.updateProfile(payload);
        if (!res.success) {
            toast.notify(res.error_message, { type: "error" });
        } else {
            toast.notify("Profile saved successfully!");
        }
        setSaving(false);
    }

    return (
        <div className="">
            <form onSubmit={onSave} >
                <label className="text-4xl font-bold">Profile</label>
                <div className="rounded-2xl bg-primary-light sm:p-6 mt-6 p-2">
                    <div className="flex gap-2 md:flex-nowrap flex-wrap">
                        <TextInput2 placeholder="First Name" value={firstName} onChange={setFirstName} required id="first-name" name="first_name" />
                        <TextInput2 placeholder="Last Name" value={lastName} onChange={setLastName} required id="last-name" name="last_name" />
                    </div>
                    {
                        customerType == CustomerType.Individual ? (
                            <div className="flex gap-2 mt-2 md:flex-nowrap flex-wrap">
                                <div className="w-full rounded-xl bg-white px-5 py-4">
                                    <div className="mb-4">
                                        <label style={{fontWeight: 700, fontSize: 12, lineHeight: "18px", color: "#1C1C1C66", fontFamily: "Inter"}} htmlFor="phone">
                                            Contact Phone
                                        </label>
                                    </div>
                                    <MuiPhoneNumber className="custom-phone w-full py-3" id="phone"
                                                    required
                                                    defaultCountry={'gb'}
                                                    value={phone}
                                                    onChange={(value) => setPhone(value as string)}/>
                                </div>
                                <TextInput2 placeholder="" label="VAT ID" value={vatId} onChange={setVatID} required={false} id="vat-id" name="vat_id" />
                            </div>) : (
                            <div className="flex gap-2 mt-2 md:flex-nowrap flex-wrap">
                                <TextInput2 placeholder="" label="Company" value={company} onChange={setCompany} required={false} id="company" name="company" />
                                <TextInput2 placeholder="" label="Company Site" value={companySite} onChange={setCompanySite} required={false} id="company-site" name="company_site" />
                            </div>)
                    }
                    <div className="flex gap-2 mt-2 md:flex-nowrap flex-wrap">
                        <CountrySelect2 country={country} onSelect={setCountry} className="px-5 py-4" />
                        <LanguageSelect language={language} onSelect={setLanguage}/>
                    </div>
                    <div className="w-full rounded-xl bg-white mt-2 px-5 py-4">
                        <label style={{fontWeight: 700, fontSize: 12, lineHeight: "18px", color: "#1C1C1C66", fontFamily: "Inter"}}>
                            Status
                        </label>
                        <div className="text-gray-400">
                            <FormControlLabel control={<Switch checked={isActive} onChange={(event) => setIsActive(event.target.checked)} />} label="Active" />
                        </div>
                    </div>
                </div>

                {
                    user?.isActive && !isActive &&
                    <div className="rounded-2xl bg-primary-light p-6 mt-4">
                        <div className="flex items-center justify-between">
                            <label className="text-md font-bold text-black-100">Notifications</label>
                            <span className="bg-red text-white px-2 py-1 rounded-md text-sm">
                            Deactivate Account
                        </span>
                        </div>

                        <div className="mt-4 rounded-xl bg-primary-purple-50 flex text-black-100 p-4">
                            <div><ErrorOutline className="w-5 h-5" /></div>
                            <div className="ml-2 pt-1">
                                <div className="font-inter text-md">You Are Deactivating Your Account</div>
                                <div className="font-inter text-sm text-black-40">For extra security, this requires you to confirm your email or phone number when you reset yousignr password. <a className="text-[#95A4FC]">Learn more</a></div>
                            </div>
                        </div>
                        <div className="flex items-center h-5 mt-4">
                            <input
                                id="confirm-deactivation"
                                type="checkbox"
                                value=""
                                className="w-4 h-4 border border-gray-300 rounded-lg bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800"
                                required
                            />
                            <label
                                htmlFor="confirm-deactivation"
                                className="ml-2 text-md font-inter text-black-100 dark:text-white"
                            >
                                I confirm my account deactivation
                            </label>
                        </div>
                    </div>
                }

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
    )
}