"use client";
import React, { useEffect, useState } from "react";
import DashboardHeader from "@/components/Dashboard/Header";
import DashboardSidebar from "@/components/Dashboard/Sidebar";
import { Box, Drawer, LinearProgress } from "@mui/material";
import { useAuthContext } from "@/auth/context";
import { GoogleAnalytics4 } from "@/utils/ga4";

export default function DashboardLayout(
    {
        children,
    }: {
        children: React.ReactNode
    }) {
    const { loading, user, isAdmin } = useAuthContext();
    const [isLoading, setIsLoading] = useState(true);
    const [showDrawer, setShowDrawer] = useState(false);

    useEffect(() => {
        if (!loading) {
            if (!user) {
                window.location.href = "/";
                return;
            }

            GoogleAnalytics4.pageView(window.location.pathname);

            if (isAdmin) {
                window.location.href = "/admin";
                return;
            }
            setIsLoading(false);
        }
    }, [isAdmin, user, loading]);

    if (isLoading) {
        return (
            <Box sx={{ width: '100%' }}>
                <LinearProgress />
            </Box>
        );
    }

    return (
        <main className="flex gap-6 max-w-[1400px] mx-auto px-2 xl:px-1">
            <script src="https://code.tidio.co/ypr2ctxdjb9wn6uti9phjwyujlr4w5pe.js" async></script>
            <div className="md:py-8 py-4 min-h-screen hidden xl:block">
                <DashboardSidebar onClickMenu={() => {}} />
            </div>
            <Drawer
                anchor="left"
                open={showDrawer}
                onClose={() => setShowDrawer(false)}
            >
                <DashboardSidebar onClickMenu={() => setShowDrawer(false)} />
            </Drawer>
            <div className="md:py-8 py-4 flex-grow flex flex-col overflow-hidden">
                <DashboardHeader toggleDrawer={() => setShowDrawer(true)}/>
                <div className="md:mt-8 mt-4 flex-grow">{children}</div>
            </div>
        </main>
    )
}
