"use client";

import { InstallAppsContext } from "@/context/Context";
import { useContext } from "react";
import { toast } from "react-toastify";

const InstallToggleButton = ({ app }) => {
  const {installedApps, setInstalledApps} = useContext(InstallAppsContext);
  console.log(installedApps, 'somting');
  const handaleinstall = () => {
    setInstalledApps([...installedApps, app]);
    toast.success(`${app.title} is installed!`);
  };
  const isInstalled = installedApps.some((iApp) => iApp.id === app.id);
  return (
    
      <button
      disabled={isInstalled ? true : false} 
       className={`btn ${isInstalled ? "btn-disabled" : "btn-primary"} text-white`} onClick={handaleinstall}> Install Now </button>
   
  );
};

export default InstallToggleButton;
