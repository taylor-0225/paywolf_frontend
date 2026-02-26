"use client";
import SunIcon from "@/assets/svg/sun.svg";
import MoonIcon from "@/assets/svg/moon.svg";
import { styled } from "@mui/styles";
import { Switch, SwitchProps } from "@mui/material";

const IOSSwitch = styled((props: SwitchProps) => (
    <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({theme}) => ({
    width: 42,
    height: 26,
    padding: 0,
    '& .MuiSwitch-switchBase': {
        padding: 0,
        margin: 2,
        transitionDuration: '300ms',
        '&.Mui-checked': {
            transform: 'translateX(16px)',
            color: '#fff',
            '& + .MuiSwitch-track': {
                backgroundColor: '#2ECA45',
                opacity: 1,
                border: 0,
            },
            '&.Mui-disabled + .MuiSwitch-track': {
                opacity: 0.5,
            },
        },
        '&.Mui-focusVisible .MuiSwitch-thumb': {
            color: '#33cf4d',
            border: '6px solid #fff',
        },
    },
    '& .MuiSwitch-thumb': {
        boxSizing: 'border-box',
        width: 22,
        height: 22,
    },
    '& .MuiSwitch-track': {
        borderRadius: 26 / 2,
        backgroundColor: '#E9E9EA',
        opacity: 1,
    },
}));

export default function ThemeSwitch() {
    return (
        <span className="flex items-center gap-4">
          <SunIcon className="h-6 w-6"/>
            <IOSSwitch/>
          <MoonIcon className="h-6 w-6 "/>
      </span>
    );
};
