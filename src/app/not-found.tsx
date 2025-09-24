import React from 'react';
import Image from "next/image";

const NotFound = () => {
    return (
        <div className="notfound-container">
            <Image
                src="/page.png"
                alt="The page went out for a walk"
                width={320}
                height={420}
                className="notfound-image"
            />
        </div>
    );
};

export default NotFound;