import { styled } from "@mui/styles";
import { InputBase } from "@mui/material";
import React, { CSSProperties, FC } from "react";


const CustomInput = styled(InputBase)(({theme}) => ({
    'label + &': {
        marginTop: 20,
    },
    '& .MuiInputBase-input': {
        borderRadius: 4,
        position: 'relative',
        backgroundColor: '#FAFAFA',
        border: 0,
        fontSize: 16,
        width: 'auto',
        padding: '10px 12px',
        // Use the system font instead of the default Roboto font.
        fontFamily: [
            '-apple-system',
            'BlinkMacSystemFont',
            '"Segoe UI"',
            'Roboto',
            '"Helvetica Neue"',
            'Arial',
            'sans-serif',
            '"Apple Color Emoji"',
            '"Segoe UI Emoji"',
            '"Segoe UI Symbol"',
        ].join(','),
        '&:focus': {
            boxShadow: `rgba(25, 118, 210, 0.25) 0 0 0 0.2rem`,
        },
    },
}));

interface Props {
    id: string;
    name: string;
    label?: string;
    value: string;
    placeholder: string;
    type?: string;
    onChange: (value: string) => void;
    style?: CSSProperties;
    required: boolean;
    disabled?: boolean
}

const TextInput2: FC<Props> = ({id, name, label, style, placeholder, value, onChange, type, required, disabled}) => {
    return (
        <div className="w-full rounded-xl bg-white px-5 py-4">
            {
                label &&
                <div className="mb-1">
                    <label style={{fontWeight: 700, fontSize: 12, lineHeight: "18px", color: "#1C1C1C66", fontFamily: "Inter"}} htmlFor={id}>
                        {label}
                    </label>
                </div>
            }
            <div className="rounded-[8px] flex items-center gap-2 text-gray-400 py-3">
                <input id={id} className="focus-visible:outline-0 text-black-100 w-full text-md font-inter"
value={value}
                       name={name}
                       onChange={(event) => onChange(event.target.value)} placeholder={placeholder}
style={style}
                       type={type ?? "text"} required={required}
                       autoComplete="new-password" aria-autocomplete="none"
disabled={disabled}/>
            </div>
        </div>
    )
}

export default TextInput2;