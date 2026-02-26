import React from "react";
import SettingsSidebar from "@/components/Settings/Sidebar";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
      <div className="rounded-3xl bg-white py-4 sm:px-4 px-2 xl:mr-8 h-full xl:flex">
          <SettingsSidebar />
          <div className="flex-grow relative">
              <div className="xl:absolute rounded-3xl w-full xl:-right-10 xl:top-0 xl:bottom-0 bg-[#F1F7FB] sm:px-6 px-1 py-8 xl:overflow-y-auto">
                  {children}
              </div>
          </div>
      </div>
  )
}
