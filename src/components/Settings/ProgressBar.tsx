"use client";
import { LinearProgress, linearProgressClasses, LinearProgressProps } from "@mui/material";
import { DefaultTheme, styled } from "@mui/styles";

const BorderLinearProgress = styled((props: LinearProgressProps & { barcolor: string }) => (
    <LinearProgress {...props} />
))(({ theme, barcolor  } : {theme: DefaultTheme, barcolor: string }) => ({
    height: 10,
    borderRadius: 5,
    [`&.${linearProgressClasses.colorPrimary}`]: {
        backgroundColor: "rgba(28, 28, 28, 0.05)",
    },
    [`& .${linearProgressClasses.bar}`]: {
        borderRadius: 5,
        backgroundColor: barcolor,
    },
}));


interface Props {
    value: number;
    color?: string;
}

export default function ProgressBar({value, color}: Props) {
    return <BorderLinearProgress variant="determinate" value={value} barcolor={ color ?? "#1a90ff"}/>
}