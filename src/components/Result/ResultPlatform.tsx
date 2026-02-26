import React from "react";
import { ScrapePlatformEnum, ScrapePlatformType } from "@/types";
import { Facebook, Google, Instagram, LinkedIn, Telegram, Twitter } from "@mui/icons-material";

interface Props {
    platform: ScrapePlatformType;
}

export default function ResultPlatform({platform}: Props) {
    switch (platform) {
        case ScrapePlatformEnum.Facebook:
            return <Facebook className="text-gray h-[32px]"/>
        case ScrapePlatformEnum.All:
            return <div className="flex items-center justify-center"><img src="/static/images/platforms/all.png" className="w-[28px] h-[28px] mb-1 text-bluedeep" alt="all" /></div>
        case ScrapePlatformEnum.LinkedIn:
            return <LinkedIn className="text-gray w-[32px] h-[32px]"/>
        case ScrapePlatformEnum.Instagram:
            return <Instagram className="text-gray w-[32px] h-[32px]"/>
        case ScrapePlatformEnum.Telegram:
            return <Telegram className="text-gray w-[32px] h-[32px]"/>
        case ScrapePlatformEnum.Twitter:
            return <Twitter className="text-gray w-[32px] h-[32px]"/>
    }

    return null;
}