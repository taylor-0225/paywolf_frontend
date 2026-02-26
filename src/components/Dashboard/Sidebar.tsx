import React from "react";
import Logo from "@/components/Logo";
import NavigationItem, { Navigation } from "@/components/Menu/MenuItem";
import DashboardIcon from "@/assets/svg/dashboard.svg";
import ResultIcon from "@/assets/svg/users.svg";
import SettingIcon from "@/assets/svg/setting.svg";
import SearchIcon from "@/assets/svg/search.svg";
import LogoutIcon from '@mui/icons-material/Logout';
import LogoutMenu from "@/components/Menu/LogoutMenu";
import {ToggleOn, Extension, CreditCard} from "@mui/icons-material";

interface Props {
    onClickMenu: () => void;
}

export default function DashboardSidebar({onClickMenu}: Props) {
    return (
        <div className="rounded-3xl bg-white dark:bg-gray-800 px-4 py-8 h-full flex flex-col min-w-[240px]">
            <Logo size="small"/>
            <div className="mt-10 flex flex-col flex-grow justify-between">
                <div>
                    <Navigation>
                        <NavigationItem onClick={onClickMenu} to={'/dashboard'}
                                        NavIcon={(props) => <DashboardIcon {...props} />} text={"Dashboard"}/>
                        <NavigationItem onClick={onClickMenu} to={'/dashboard/results'}
                                        NavIcon={(props) => <ResultIcon {...props} />} text={"All Result"}/>
                    </Navigation>
                    <label className="text-[#A6A6A6] font-bold ml-6">Tools</label>
                    <Navigation>
                        <NavigationItem onClick={onClickMenu} to={'/dashboard/search'}
                                        NavIcon={(props) => <SearchIcon {...props} />} text={"Search"} parent/>
                        <NavigationItem onClick={onClickMenu} to={'/dashboard/campaigns'}
                                        NavIcon={(props) => <ToggleOn {...props} />} text={"Campaigns"} parent/>
                        <NavigationItem onClick={onClickMenu} to={'https://chrome.google.com/webstore/detail/mbmhioaledmmccmgijibpioglmlomefo'} target="_blank"
                                        NavIcon={(props) => <Extension {...props} />} text={"Chrome Extension"} parent/>
                    </Navigation>
                    <label className="text-[#A6A6A6] font-bold ml-6">Settings</label>
                    <Navigation>
                        <NavigationItem onClick={onClickMenu} to={'/dashboard/credits'} NavIcon={(props) => <CreditCard {...props} />} text={"Credits"} />
                        <NavigationItem onClick={onClickMenu} to={'/dashboard/settings'}
                                        NavIcon={(props) => <SettingIcon {...props} />} text={"Settings"} parent/>
                    </Navigation>
                </div>
                <Navigation>
                    <LogoutMenu NavIcon={(props) => <LogoutIcon {...props} />} text={"Logout"}/>
                </Navigation>
            </div>
        </div>);
}