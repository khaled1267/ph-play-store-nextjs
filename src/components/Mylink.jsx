'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const Mylink = ({ href,children}) => {
    const pathname= usePathname();
   
    return (
        <div>
            <Link href={href} className={pathname === href ? " pb-2 font-bold border-b-2 border-purple-500" : ""}>{children} </Link>
        </div>
    );
};

export default Mylink;