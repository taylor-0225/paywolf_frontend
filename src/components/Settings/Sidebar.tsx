"use client";
import React from "react";
import NavigationItem, { Navigation } from "@/components/Menu/MenuItem";
import {AccountCircle, CreditCard, Link, Notifications, Password} from "@mui/icons-material";

export default function SettingsSidebar() {
    return (
        <div className="rounded-3xl bg-white dark:bg-gray-800 xl:h-full py-2 flex flex-col min-w-[240px]">
            <label className="text-4xl font-bold text-center">Settings</label>
            <div className="mt-10">
                <Navigation>
                    <NavigationItem to={'/dashboard/settings'} NavIcon={(props) => <AccountCircle {...props} />} text={"Profile"} onClick={() => {}}/>
                    <NavigationItem to={'/dashboard/settings/billing'} NavIcon={(props) => <CreditCard {...props} />} text={"Billing"} onClick={() => {}}/>
                    <NavigationItem to={'/dashboard/settings/notification'} NavIcon={(props) => <Notifications {...props} />} text={"Notification"} onClick={() => {}}/>
                    <NavigationItem to={'/dashboard/settings/password'} NavIcon={(props) => <Password {...props} />} text={"Password"} onClick={() => {}}/>
                </Navigation>
            </div>
        </div>);
}