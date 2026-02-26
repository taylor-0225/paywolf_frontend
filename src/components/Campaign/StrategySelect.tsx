import React from "react";
import { MenuItem, Select } from "@mui/material";
import { styled } from "@mui/styles";
import {CampaignStrategy} from "@/types";

interface Props {
    strategy: CampaignStrategy;
    onSelect: (strategy: CampaignStrategy) => void;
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

export default function StrategySelect({strategy, onSelect}: Props) {

    return (
        <div>
            <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black"}}>Campaign Type <span className="text-red">*</span></label>
            <CustomSelect
                id="list-select"
                className="w-full mt-1"
                onChange={(event) => onSelect(event.target.value as CampaignStrategy)}
                size="small"
                value={strategy}
            >
                <MenuItem value={CampaignStrategy.LinkedinInvite}>
                    <div className="flex items-center py-1 px-2">
                        LinkedIn Connect
                    </div>
                </MenuItem>
                <MenuItem value={CampaignStrategy.LinkedinMessage}>
                    <div className="flex items-center py-1 px-2">
                        LinkedIn Message
                    </div>
                </MenuItem>
                <MenuItem value={CampaignStrategy.LinkedinFollow}>
                    <div className="flex items-center py-1 px-2">
                        LinkedIn Follow
                    </div>
                </MenuItem>
                <MenuItem value={CampaignStrategy.Email}>
                    <div className="flex items-center py-1 px-2">
                        Email
                    </div>
                </MenuItem>
            </CustomSelect>
        </div>

    );
}