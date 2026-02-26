import React from "react";
import { MenuItem, Select } from "@mui/material";
import { styled } from "@mui/styles";
import { getRoleLabel } from "@/utils/common";
import {PlanEnum, RoleEnum, RoleType} from "@/types";
import PlanSelect from "@/components/Admin/customer/PlanSelect";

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

export default function AddPlanSelect({plan, onSelect, disabled}: Props) {
    let plans = [PlanEnum.Free, PlanEnum.Ultimate];

    return (
        <div className="w-full">
            <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black", fontFamily: "Inter"}} htmlFor="role-select">
                Plan <span className="text-red">*</span>
            </label>
            <CustomSelect
                id="role-select"
                className="w-full mt-1"
                onChange={(event) => onSelect(event.target.value as PlanEnum)}
                size="small"
                value={plan}
                disabled={disabled}
            >
                {
                    plans.map(plan => <MenuItem key={plan} value={plan}>
                        <div className="flex items-center py-1 px-2">
                            {plan}
                        </div>
                    </MenuItem>)
                }
            </CustomSelect>
        </div>

    );
}