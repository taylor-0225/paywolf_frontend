import React, { CSSProperties, FC } from "react";

interface Props {
    id: string;
    label?: string;
    value: string;
    placeholder: string;
    onChange: (value: string) => void;
    style?: CSSProperties;
    height?: number;
    required: boolean;
}

const TextArea: FC<Props> = ({id, label, style, placeholder, value, onChange, required}) => {
    return (
        <div className="w-full">
            <label style={{fontWeight: 700, fontSize: 18, lineHeight: "26px", color: "black"}} htmlFor={id}>
                {label}{" "}
                {required && <span className="text-red">*</span>}
            </label>
            <div className="mt-1 bg-[#FAFAFA] px-4 py-3 rounded-[8px] flex items-center gap-2 text-gray-400">
                <textarea id={id} className="bg-[#FAFAFA] focus-visible:outline-0 text-black-100 w-full"
value={value}
                       onChange={(event) => onChange(event.target.value)} placeholder={placeholder}
style={style}
                       required={required}/>
            </div>
        </div>
    )
}

export default TextArea;