import React from "react";
import {styled} from "@mui/styles";
import {MenuItem, Select} from "@mui/material";
import {CountryRegionData, LinkedinCountryRegionData} from "@/utils/constants";
import {ScrapePlatformEnum, ScrapePlatformType} from "@/types";

interface Props {
    country: string;
    region: string;
    onSelect: (region: string) => void;
    platform: ScrapePlatformType;
    required?: boolean;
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

export default function RegionSelect({country, region, onSelect, platform, required = true}: Props) {
    let regions: Array<{ text: string, value: string }> = [];
    switch (platform) {
        case ScrapePlatformEnum.All:
        {
            const countryRegions = CountryRegionData.find(d => d[1] == country);
            if (countryRegions) {
                regions = (countryRegions[2] as string[]).map((r) => ({ text: r, value: r}));
            }
            break;
        }
        case ScrapePlatformEnum.LinkedIn:
        {
            const countryRegions = LinkedinCountryRegionData.find(d => d[1] == country);
            if (countryRegions) {
                regions = (countryRegions[2] as string[]).map((r) => {
                    const d = r.split("~");
                    return { text: d[0], value: r };
                });
            }
            break;
        }
    }

    return (
        <div>
            <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black"}}>Region {required && <span
                className="text-red">*</span>}</label>

            <CustomSelect
                id="country-select"
                className="w-full mt-1"
                onChange={(event) => onSelect(event.target.value as string)}
                size="small"
                value={region}
                required={required}
            >
                {
                    regions.map(region => <MenuItem key={region.value} value={region.value}>
                        <div className="flex items-center py-1 px-2">
                            {region.text}
                        </div>
                    </MenuItem>)
                }
            </CustomSelect>
        </div>

    );
}