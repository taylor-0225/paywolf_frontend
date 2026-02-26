import React from "react";
import { MenuItem, Select } from "@mui/material";
import { styled } from "@mui/styles";
import {LeadList} from "@/types";

interface Props {
    list: number | undefined;
    lists: Array<LeadList>;
    onSelect: (listId: number) => void;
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

export default function ListSelect({list, lists, onSelect}: Props) {

    return (
        <div>
            <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black"}}>Select List <span className="text-red">*</span></label>
            <CustomSelect
                id="list-select"
                className="w-full mt-1"
                onChange={(event) => onSelect(event.target.value as number)}
                size="small"
                value={list}
            >
                {
                    lists.map(l => <MenuItem key={l.id} value={l.id}>
                        <div className="flex items-center py-1 px-2">
                            {l.listName} ({l.keyword} - {l.region} {l.country})
                        </div>
                    </MenuItem>)
                }
            </CustomSelect>
        </div>

    );
}