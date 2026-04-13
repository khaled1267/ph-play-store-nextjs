import React from 'react';

const dashboadlayout = ({children}) => {
    return (
        <div className='flex'>
            <div className='bg-gray-800 h-[100vh] w-[20%] text-white'>
                <h1>side bar</h1>
            </div>
            {children}
        </div>
    );
};

export default dashboadlayout;