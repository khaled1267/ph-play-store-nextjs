"use client";

import React, { useContext } from "react";
import { toast } from "react-toastify";
import Image from "next/image";
import { InstallAppsContext } from "@/context/Context";

const InstallApps = () => {
  const { installedApps, setInstalledApps } = useContext(InstallAppsContext);

  const handleUninstall = (app) => {
    const restApps = installedApps.filter(
      (iApp) => iApp.id !== app.id
    );

    setInstalledApps(restApps);
    toast.warning(`${app.title} is uninstalled!`);
  };

  if (!installedApps || installedApps.length === 0) {
    return (
      <div className="container mx-auto my-10">
        <h2 className="font-bold text-4xl text-center my-5">
          No installed apps found!
        </h2>
      </div>
    );
  }

  return (
    <div className="container mx-auto my-10">
      {installedApps.map((app) => (
        <div
          key={app.id}
          className="flex gap-4 items-center justify-between shadow p-4 rounded-md bg-slate-100 mb-4"
        >
          <div className="flex items-center gap-4">
            <Image
              src={app.image}
              width={120}
              height={120}
              alt={app.title}
              className="rounded"
            />
            <h2 className="font-semibold text-2xl">
              {app.title}
            </h2>
          </div>

          <button
            className="btn bg-red-500 text-white px-4 py-2 rounded"
            onClick={() => handleUninstall(app)}
          >
            Uninstall
          </button>
        </div>
      ))}
    </div>
  );
};

export default InstallApps;