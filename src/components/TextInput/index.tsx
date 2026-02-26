import React, { CSSProperties, FC } from "react";

interface Props {
    id: string;
    label?: string;
    value: string | undefined;
    placeholder: string;
    type?: string;
    onChange: (value: string) => void;
    prefix?: React.ReactNode;
    style?: CSSProperties;
    required: boolean;
    disabled?: boolean;
}

const TextInput: FC<Props> = ({id, label, style, placeholder, value, onChange, prefix, type, required, disabled}) => {
    return (
        <div className="w-full">
            {
                label &&
                <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black"}} htmlFor={id}>
                    {label}{" "}
                    {required && <span className="text-red">*</span>}
                </label>
            }
            <div className="mt-1 bg-[#FAFAFA] px-4 py-2 rounded-[8px] flex items-center gap-2 text-gray-400">
                {
                    prefix ? prefix : null
                }
                <input id={id} className="bg-[#FAFAFA] focus-visible:outline-0 text-black-100 w-full"
                       value={value}
                       onChange={(event) => onChange(event.target.value)} placeholder={placeholder}
                       style={style}
                       type={type ?? "text"} required={required}
                       autoComplete="new-password"
                       disabled={disabled}/>
            </div>
        </div>
    )
}

export default TextInput;