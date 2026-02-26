import React from "react";
import {ScrapeTypeEnum, SearchTypeEnum} from "@/types";
import {Business, Person, Work} from "@mui/icons-material";

interface Props {
    searchType: ScrapeTypeEnum;
}

export default function ResultType({searchType}: Props) {
    switch (searchType) {
        case ScrapeTypeEnum.Company:
            return <Business className="text-gray h-[32px]"/>
        case ScrapeTypeEnum.Leads:
            return <Person className="text-gray h-[32px]"/>
        // case SearchTypeEnum.Job:
        //     return <Work className="text-gray h-[32px]"/>
    }

    return null;
}