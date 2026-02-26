"use client";
import React from "react";
import NavigationItem, { Navigation } from "@/components/Menu/MenuItem";
import {AccountCircle, CreditCard, Password} from "@mui/icons-material";

export default function AdminSettingsSidebar() {
    return (
        <div className="rounded-3xl bg-white dark:bg-gray-800 xl:h-full py-2 flex flex-col min-w-[240px]">
            <label className="text-4xl font-bold text-center">Settings</label>
            <div className="mt-10">
                <Navigation>
                    <NavigationItem to={'/admin/settings'} NavIcon={(props) => <AccountCircle {...props} />} text={"Profile"} onClick={() => {}}/>
                    {/*<NavigationItem to={'/admin/settings/scrapping'} NavIcon={(props) => <Link {...props} />} text={"Platform"} onClick={() => {}}/>*/}
                    <NavigationItem to={'/admin/settings/billing'} NavIcon={(props) => <CreditCard {...props} />} text={"Billing"} onClick={() => {}}/>
                    <NavigationItem to={'/admin/settings/password'} NavIcon={(props) => <Password {...props} />} text={"Password"} onClick={() => {}}/>
                </Navigation>
            </div>
        </div>);
}