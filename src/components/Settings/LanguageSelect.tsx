import React from "react";
import { MenuItem, Select } from "@mui/material";
import { styled } from "@mui/styles";
import { LANGUAGES } from "@/utils/constants";

interface Props {
    language: string;
    onSelect: (country: string) => void;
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

export default function LanguageSelect({language, onSelect}: Props) {
    return (
        <div className="w-full rounded-xl bg-white px-5 py-4">
            <label style={{fontWeight: 700, fontSize: 18, lineHeight: "26px", color: "black"}} htmlFor="language-select">
                Language
            </label>
            <CustomSelect
                id="language-select"
                className="w-full mt-4"
                onChange={(event) => onSelect(event.target.value as string)}
                size="small"
                value={language}
                required
            >
                {
                    LANGUAGES.map(language => <MenuItem key={language.code} value={language.value}>
                        <div className="flex items-center py-1 px-2">
                            <img
                                loading="lazy"
                                width="30"
                                className="mr-2"
                                src={`https://flagcdn.com/w20/${language.code.toLowerCase()}.png`}
                                srcSet={`https://flagcdn.com/w40/${language.code.toLowerCase()}.png 2x`}
                                alt=""
                            />
                            {language.label} ({language.code})
                        </div>
                    </MenuItem>)
                }
            </CustomSelect>
        </div>

    );
}