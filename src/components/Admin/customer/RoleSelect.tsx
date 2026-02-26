import React from "react";
import {MenuItem, Select} from "@mui/material";
import {styled} from "@mui/styles";
import {getRoleLabel} from "@/utils/common";
import {RoleEnum, RoleType} from "@/types";

interface Props {
    role: RoleType;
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

export default function RoleSelect({role, onSelect, disabled}: Props) {
    let roles = [];
    if (role == RoleEnum.User) {
        roles = [RoleEnum.User];
    } else {
        roles = [RoleEnum.Staff, RoleEnum.Admin];
    }

    return (
        <div className="w-full rounded-xl bg-white px-5 py-4">
            <label style={{fontWeight: 700, fontSize: 12, lineHeight: "18px", color: "#1C1C1C66", fontFamily: "Inter"}} htmlFor="language-select">
                Role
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