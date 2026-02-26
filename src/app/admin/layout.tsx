"use client"
import React, { useEffect, useState } from "react";
import AdminSidebar from "@/components/Admin/Sidebar";
import AdminHeader from "@/components/Admin/Header";
import { Box, Drawer, LinearProgress } from "@mui/material";
import { useAuthContext } from "@/auth/context";

export default function AdminLayout(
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

            console.log("location", location.pathname, user, isAdmin);

            if (!isAdmin) {
                window.location.href = "/dashboard";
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
            <div className="md:py-8 py-4 min-h-screen hidden xl:block">
                <AdminSidebar onClickMenu={() => {
                }}/>
            </div>
            <Drawer
                anchor="left"
                open={showDrawer}
                onClose={() => setShowDrawer(false)}
            >
                <AdminSidebar onClickMenu={() => setShowDrawer(false)}/>
            </Drawer>
            <div className="md:py-8 py-4 flex-grow flex flex-col overflow-hidden">
                <AdminHeader toggleDrawer={() => setShowDrawer(true)}/>
                <div className="md:mt-8 mt-4 flex-grow">{children}</div>
            </div>
        </main>
    )
}
