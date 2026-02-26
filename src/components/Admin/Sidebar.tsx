import React from "react";
import NavigationItem, { Navigation } from "@/components/Menu/MenuItem";
import AnalyticsIcon from "@/assets/svg/analytics.svg";
import SaleIcon from "@/assets/svg/sales.svg";
import PackageIcon from "@/assets/svg/packages.svg";
import CustomerIcon from "@/assets/svg/customer.svg";
import SettingIcon from "@/assets/svg/setting.svg";
import LogoutMenu from "@/components/Menu/LogoutMenu";
import LogoutIcon from "@mui/icons-material/Logout";
import InsideLogo from "@/components/Logo/InsideLogo";
import {CreditCard} from "@mui/icons-material";

interface Props {
    onClickMenu: () => void;
}

export default function AdminSidebar({onClickMenu}: Props) {
    return (
        <div className="rounded-3xl bg-white dark:bg-gray-800 px-4 py-8 h-full flex flex-col min-w-[240px]">
            <InsideLogo size="small"/>
            <div className="mt-10 flex flex-col flex-grow justify-between">
                <div>
                    <Navigation>
                        <NavigationItem onClick={onClickMenu} to={'/admin'}
                                        NavIcon={(props) => <AnalyticsIcon {...props} />} text={"Analytics"}/>
                        <NavigationItem onClick={onClickMenu} to={'/admin/sales'}
                                        NavIcon={(props) => <SaleIcon {...props} />} text={"Sales"}/>
                        <NavigationItem onClick={onClickMenu} to={'/admin/packages'}
                                        NavIcon={(props) => <PackageIcon {...props} />} text={"Packages"}/>
                        <NavigationItem onClick={onClickMenu} to={'/admin/billing'}
                                        NavIcon={(props) => <CreditCard {...props} />} text={"Billing"}/>
                        <NavigationItem onClick={onClickMenu} to={'/admin/customer'}
                                        NavIcon={(props) => <CustomerIcon {...props} />} text={"Customer"}/>
                    </Navigation>
                    <label className="text-[#A6A6A6] font-bold ml-6">Settings</label>
                    <Navigation>
                        <NavigationItem onClick={onClickMenu} to={'/admin/settings'}
                                        NavIcon={(props) => <SettingIcon {...props} />} text={"Settings"}
parent/>
                    </Navigation>
                </div>
                <Navigation>
                    <LogoutMenu NavIcon={(props) => <LogoutIcon {...props} />} text={"Logout"}/>
                </Navigation>
            </div>
        </div>);
}