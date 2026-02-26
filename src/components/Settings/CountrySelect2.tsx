import React, { useState } from "react";
import { Autocomplete, Box, InputAdornment, MenuItem, Select, TextField } from "@mui/material";
import { CountryType } from "@/types";
import { styled } from "@mui/styles";
import { COUNTRIES } from "@/utils/constants";

interface Props {
    country: string;
    onSelect: (country: string) => void;
    className?: String;
    textStyle?: any;
}

const CustomSelect = styled(Select)(({theme}) => ({
    '&': {
        background: "#FAFAFA",
        borderRadius: "8px",
    },
    '& fieldset': {
        border: "0px",
    },
}))

export default function CountrySelect2({country, onSelect, className = "", textStyle = {}}: Props) {
    return (
        <div className={"w-full rounded-xl bg-white " + className}>
            <label style={{fontWeight: 700, fontSize: 12, lineHeight: "18px", color: "#1C1C1C66", fontFamily: "Inter", ...textStyle}} htmlFor="country-select">
                Country
            </label>
            <CustomSelect
                id="country-select"
                className="w-full mt-1"
                onChange={(event) => onSelect(event.target.value as string)}
                size="small"
                value={country}
                required
            >
                {
                    COUNTRIES.map(country => <MenuItem key={country.code} value={country.code}>
                        <div className="flex items-center py-1 px-2">
                            <img
                                loading="lazy"
                                width="30"
                                className="mr-2"
                                src={`https://flagcdn.com/w20/${country.code.toLowerCase()}.png`}
                                srcSet={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png 2x`}
                                alt=""
                            />
                            {country.country} ({country.code})
                        </div>
                    </MenuItem>)
                }
            </CustomSelect>
        </div>

    );
}