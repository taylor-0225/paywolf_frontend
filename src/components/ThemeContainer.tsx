"use client"

import {createTheme, ThemeProvider} from "@mui/material/styles";
import {lime} from "@mui/material/colors";
import {ReactNode} from "react";

const theme = createTheme({
    palette: {
        primary: {
            main: "#000000",
        },
        secondary: lime,
    },
});

export default function ThemeContainer({ children }: { children: ReactNode }){
    return (
        <ThemeProvider theme={theme} >
            { children }
        </ThemeProvider>
    )
}