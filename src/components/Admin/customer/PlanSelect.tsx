import React from "react";
import {MenuItem, Select} from "@mui/material";
import {styled} from "@mui/styles";
import {getRoleLabel} from "@/utils/common";
import {PlanEnum, RoleEnum, RoleType} from "@/types";

interface Props {
    plan: PlanEnum;
    onSelect: (role: PlanEnum) => void;
    disabled?: boolean;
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

export default function PlanSelect({plan, onSelect, disabled}: Props) {
    let plans = [PlanEnum.Free, PlanEnum.Ultimate];


    return (
        <div className="w-full rounded-xl bg-white px-5 py-4">
            <label style={{fontWeight: 700, fontSize: 12, lineHeight: "18px", color: "#1C1C1C66", fontFamily: "Inter"}} htmlFor="language-select">
                Plan
            </label>
            <CustomSelect
                id="plan-select"
                className="w-full mt-1"
                onChange={(event) => onSelect(event.target.value as PlanEnum)}
                size="small"
                value={plan}
                disabled={disabled}
            >
                {
                    plans.map(plan => <MenuItem key={plan} value={plan}>
                        <div className="flex items-center py-1 px-2 capitalize">
                            {plan}
                        </div>
                    </MenuItem>)
                }
            </CustomSelect>
        </div>

    );
}