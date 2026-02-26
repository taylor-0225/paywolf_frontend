import React from "react";
import { MenuItem, Select } from "@mui/material";
import { styled } from "@mui/styles";
import { getRoleLabel } from "@/utils/common";
import { RoleEnum, RoleType } from "@/types";

interface Props {
    role: RoleType;
    isAdmin: boolean;
    onSelect: (role: RoleType) => void;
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

export default function AddRoleSelect({role, isAdmin, onSelect, disabled}: Props) {
    let roles = [RoleEnum.User, RoleEnum.Staff, RoleEnum.Admin];
    if (!isAdmin) {
       roles = [RoleEnum.User];
    }

    return (
        <div className="w-full">
            <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black", fontFamily: "Inter"}} htmlFor="role-select">
                Role <span className="text-red">*</span>
            </label>
            <CustomSelect
                id="role-select"
                className="w-full mt-1"
                onChange={(event) => onSelect(event.target.value as RoleType)}
                size="small"
                value={role}
                disabled={disabled}
            >
                {
                    roles.map(role => <MenuItem key={role} value={role}>
                        <div className="flex items-center py-1 px-2">
                            {getRoleLabel(role)}
                        </div>
                    </MenuItem>)
                }
            </CustomSelect>
        </div>

    );
}