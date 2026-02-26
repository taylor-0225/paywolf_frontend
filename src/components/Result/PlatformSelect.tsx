import { ScrapePlatformEnum, ScrapePlatformType } from "@/types";
import React from "react";
import { MenuItem, Select } from "@mui/material";
import { styled } from "@mui/styles";

interface Props {
    platform: string;
    onSelectPlatform: (platform: ScrapePlatformType) => void;
    disabled?: boolean;
}

const CustomSelect = styled(Select)(({theme}) => ({
    '&': {
        background: "#FAFAFA",
        borderRadius: "8px",
        minHeight: "40px",
    },
    '& .MuiSelect-select': {
        padding: "4px 14px",
    },
    '& fieldset': {
        border: "0px",
    },
}))

export default function PlatformSelect({platform, onSelectPlatform, disabled=false}: Props) {
    const platforms = [
        {
            label: "Web Scraper",
            value: ScrapePlatformEnum.All,
            icon: "/static/images/platforms/all.png"
        },
        {
            label: "Linkedin",
            value: ScrapePlatformEnum.LinkedIn,
            icon: "/static/images/platforms/linkedin.png"
        },
        // {
        //     label: "Facebook",
        //     value: ScrapePlatformEnum.Facebook,
        //     icon: "/static/images/platforms/facebook.png"
        // },
        // {
        //     label: "Twitter",
        //     value: ScrapePlatformEnum.Twitter,
        //     icon: "/static/images/platforms/twitter.png"
        // },
        // {
        //     label: "Telegram",
        //     value: ScrapePlatformEnum.Telegram,
        //     icon: "/static/images/platforms/telegram.png"
        // },
        // {
        //     label: "Instagram",
        //     value: ScrapePlatformEnum.Instagram,
        //     icon: "/static/images/platforms/instagram.png"
        // }
    ]
    return (
        <div>
            <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black"}}>Platform <span className="text-red">*</span></label>
            {/*<div className="flex md:gap-8 gap-4 mt-4 flex-wrap">*/}
            {/*    {*/}
            {/*        platforms.map(p => (*/}
            {/*            <div*/}
            {/*                key={p.value}*/}
            {/*                className={"flex flex-col items-center caption3 cursor-pointer " + (p.value == platform ? "text-black-100" : "text-bluedeep")}*/}
            {/*                onClick={() => onSelectPlatform(p.value)}>*/}
            {/*                <img src={p.icon} className="w-[48px] md:w-[72px] rounded-2xl mb-1" alt={p.label}/>{p.label}*/}
            {/*            </div>))*/}
            {/*    }*/}
            {/*</div>*/}
            <CustomSelect
                id="platform-select"
                className="w-full mt-1"
                onChange={(event) => onSelectPlatform(event.target.value as ScrapePlatformType)}
                size="small"
                disabled={disabled}
                value={platform}
            >
                {
                    platforms.map(p => <MenuItem key={p.value} value={p.value}>
                        <div className="flex items-center py-1 px-2">
                            <img
                                loading="lazy"
                                width="30"
                                className="mr-2"
                                src={p.icon}
                                alt=""
                            />
                            {p.label}
                        </div>
                    </MenuItem>)
                }
            </CustomSelect>
        </div>
    )
}