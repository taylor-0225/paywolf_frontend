import React from "react";
import './globals.css'
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import type { Metadata } from 'next'
import favicon from '../../public/favicon.ico';
import { ToastContainer } from "@/components/Toast";
import { AuthProvider } from "@/auth/context";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { lime } from '@mui/material/colors';
import ThemeContainer from "@/components/ThemeContainer";

export const metadata: Metadata = {
    title: 'Paywolf',
    description: 'The Ultimate Growth Platform Powered by AI',
    robots: 'follow, index',
    icons: {
        icon: [
            {rel: "icon", type: "image/png", sizes: "32x32", url: '/favicon-32x32.png'},
            {rel: "icon", type: "image/png", sizes: "16x16", url: '/favicon-16x16.png'},
            {rel: "icon", url: '/favicon.ico'},
        ],
        apple: [
            {rel: "apple-touch-icon", sizes: "180x180", url: "/apple-touch-icon.png"},
        ],
    },
    manifest: '/site.webmanifest.json'
}

export default function RootLayout(
    {
        children,
    }: {
        children: React.ReactNode
    }) {

    return (
        <html lang="en">
        <head>
            <link rel="shortcut icon" href={favicon.src} type="image/x-icon"/>
            <title>{metadata.title as string}</title>
            <script src="/static/js/hotjar.js" async />
            <script src="/static/js/mouseflow.js" async />
        </head>
        <body className="font-quicksand text-black-100">
        <ToastContainer/>
        <ThemeContainer>
            <AuthProvider>
                {children}
            </AuthProvider>
        </ThemeContainer>
        </body>
        </html>
    )
}
