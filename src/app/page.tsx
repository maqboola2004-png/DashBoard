"use client";

import HomePage from "@/components/HomePage";
import Header from "@/components/Header";
import Dashboard from "@/components/Dash"
import { useState } from "react";

export default function Home() {
  const [sideBarcollapsed, setSideBarcollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500">
      
      <div className="flex h-screen overflow-hidden">
        
        <HomePage
          collapsed={sideBarcollapsed}
          ontoggle={() => setSideBarcollapsed(!sideBarcollapsed)}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />

        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <Dashboard/>
        </div>

      </div>
    </div>
  );
}