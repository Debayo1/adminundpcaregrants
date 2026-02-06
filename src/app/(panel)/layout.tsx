import React from "react";
import { SideBar } from "@/components/side-bar";

const PanelLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="max-w-[1440px] mx-auto grid grid-cols-[230px_1fr] h-screen overflow-hidden">
      <SideBar />
      <div className="overflow-auto p-4">{children}</div>
    </main>
  );
};

export default PanelLayout;
