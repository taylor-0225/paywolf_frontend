import React from "react";
import { styled } from "@mui/styles";
import {Autocomplete, Box, MenuItem, Select, TextField} from "@mui/material";
import { LinkedInIndustries } from "@/utils/constants";

interface Props {
    industry: string[] | null;
    onSelect: (size: string[]) => void;
    required?: boolean;
}

const CustomAutocomplete = styled(Autocomplete)(({theme}) => ({
    '&': {
        background: "#FAFAFA",
        borderRadius: "8px",
        maxWidth: "380px"
    },
    '& .MuiSelect-select': {
        padding: "4px 14px",
        height: "24px",
    },
    '& fieldset': {
        border: "0px",
    },
}))

export default function IndustrySelect({industry, onSelect, required = true}: Props) {
    return (
        <div className="max-w-[380px]">
            <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black"}}>Industry {required && <span
                className="text-red">*</span>}</label>

            <CustomAutocomplete
                id="industry-select"
                className="sm:w-full mt-1 w-[284px]"
                onChange={(event: any, newValue: any) => {
                    onSelect(newValue.map((v: any) => v.value));
                }}
                size="small"
                options={LinkedInIndustries}
                autoHighlight
                getOptionLabel={(option: any) => option.text}
                multiple
                renderOption={(props: any, option: any) => (
                    <Box component="li" {...props}>
                        {option.text}
                    </Box>
                )}
                renderInput={(params: any) => (
                    <TextField
                        {...params}
                        // label="Choose industries"
                        inputProps={{
                            ...params.inputProps,
                            autoComplete: 'new-password', // disable autocomplete and autofill
                        }}
                    />
                )}
            />
        </div>

    );
}