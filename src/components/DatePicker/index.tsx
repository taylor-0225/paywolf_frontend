import React, { CSSProperties, FC } from "react";
import { DatePicker as MUIDatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import {Dayjs} from "dayjs";

interface Props {
    id: string;
    label?: string;
    value: Dayjs | null;
    placeholder: string;
    type?: string;
    onChange: (value: Dayjs | null) => void;
    style?: CSSProperties;
    required: boolean;
    disabled?: boolean;
}

const DatePicker: FC<Props> = ({id, label, style, placeholder, value, onChange, type, required, disabled}) => {
    return (
        <div className="w-full">
            {
                label &&
                <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black"}} htmlFor={id}>
                    {label}{" "}
                    {required && <span className="text-red">*</span>}
                </label>
            }
            <div className="mt-1">
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <MUIDatePicker value={value} onChange={(v) => onChange(v)}/>
                </LocalizationProvider>
            </div>
        </div>
    )
}

export default DatePicker;