"use client";
import { Appsidebar } from "@/components/appsidebar";
import { Button } from "@/components/ui/button";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useRouter } from "next/navigation";
import React from "react";
import toast from "react-hot-toast";

const Dashboard = () => {
  const route = useRouter();
  const handleLogout = () => {
    route.push("/login");
    toast.success("Logout successful!");
  };
  return (
    <div className="h-screen overflow-hidden">
      <div className="ml-[92%] mt-4">
        <Button onClick={handleLogout} className="cursor-pointer">
          Logout
        </Button>
      </div>
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-2xl font-bold">Welcome to Dashboard</h1>
      </div>
      <SidebarProvider>
        <Appsidebar />
      </SidebarProvider>
    </div>
  );
};

export default Dashboard;
