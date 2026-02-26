import React from "react";
import { MenuItem, Select } from "@mui/material";
import { styled } from "@mui/styles";
import { SearchTypeEnum } from "@/types";
interface Props {
    searchType: SearchTypeEnum;
    onSelect: (country: SearchTypeEnum) => void;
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

export default function SearchTypeSelect({searchType, onSelect}: Props) {
    const searchTypes = [
        { label: "Company", value: SearchTypeEnum.Company },
        { label: "Job", value: SearchTypeEnum.Job },
        { label: "Person", value: SearchTypeEnum.Person }
    ];

    return (
        <div>
            <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black"}}>Search Type <span className="text-red">*</span></label>
            <CustomSelect
                id="country-select"
                className="w-full mt-1"
                onChange={(event) => onSelect(event.target.value as SearchTypeEnum)}
                size="small"
                value={searchType}
            >
                {
                    searchTypes.map(st => <MenuItem key={st.value} value={st.value}>
                        <div className="flex items-center py-1 px-2">
                            {st.label}
                        </div>
                    </MenuItem>)
                }
            </CustomSelect>
        </div>

    );
}