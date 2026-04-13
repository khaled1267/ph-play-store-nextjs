
'use client';
import InstalledAppsProvider from '@/context/Context';


const Provider = ({children}) => {
    return (
        <div>
            <InstalledAppsProvider>{children}</InstalledAppsProvider>
        </div>
    );
};

export default Provider;