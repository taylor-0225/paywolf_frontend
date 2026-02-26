import React from "react";
import { MenuItem, Select } from "@mui/material";
import { styled } from "@mui/styles";
import {CountryRegionData, LinkedinCountryRegionData} from "@/utils/constants";
import {ScrapePlatformEnum, ScrapePlatformType} from "@/types";
interface Props {
    country: string;
    onSelect: (country: string) => void;
    platform: ScrapePlatformType;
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

export default function CountrySelect({country, onSelect, platform}: Props) {
    let countries = CountryRegionData.map(d => ({ label: d[0] as string, code: d[1] as string}));
    switch (platform) {
        case ScrapePlatformEnum.LinkedIn:
            countries = LinkedinCountryRegionData.map(d => ({ label: d[0] as string, code: d[1] as string}));
    }

    return (
        <div>
            <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black"}}>Country <span className="text-red">*</span></label>
            <CustomSelect
                id="country-select"
                className="w-full mt-1"
                onChange={(event) => onSelect(event.target.value as string)}
                size="small"
                value={country}
            >
                {
                    countries.map(country => <MenuItem key={country.code} value={country.code}>
                        <div className="flex items-center py-1 px-2">
                            <img
                                loading="lazy"
                                width="30"
                                className="mr-2"
                                src={`https://flagcdn.com/w20/${country.code.toLowerCase()}.png`}
                                srcSet={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png 2x`}
                                alt=""
                            />
                            {country.label} ({country.code})
                        </div>
                    </MenuItem>)
                }
            </CustomSelect>
        </div>

    );
}