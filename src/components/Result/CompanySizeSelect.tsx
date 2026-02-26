import React from "react";
import { styled } from "@mui/styles";
import { MenuItem, Select } from "@mui/material";
import { LinkedInCompanySizes } from "@/utils/constants";

interface Props {
    companySize: string[];
    onSelect: (size: string[]) => void;
    required?: boolean;
}

const CustomSelect = styled(Select)(({theme}) => ({
    '&': {
        background: "#FAFAFA",
        borderRadius: "8px",
        height: "40px",
        maxWidth: "380px"
    },
    '& .MuiSelect-select': {
        padding: "4px 14px",
        height: "24px",
    },
    '& fieldset': {
        border: "0px",
    },
}))

export default function CompanySizeSelect({companySize, onSelect, required = true}: Props) {
    return (
        <div className="max-w-[380px]">
            <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black"}}>Company size {required && <span className="text-red">*</span>}</label>
            <CustomSelect
                id="country-select"
                className="sm:w-full mt-1 w-[284px]"
                onChange={(event) => {
                    const {
                        target: { value },
                    } = event;
                    onSelect(
                        // On autofill we get a stringified value.
                        typeof value === 'string' ? value.split(',') : value as string[],
                    );
                }}
                size="small"
                value={companySize}
                required={required}
                multiple
            >
                {
                    LinkedInCompanySizes.map(s => <MenuItem key={s.value} value={s.value}>
                        {s.text}
                    </MenuItem>)
                }
            </CustomSelect>
        </div>

    );
}