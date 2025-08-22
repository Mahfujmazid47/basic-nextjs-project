import React from 'react';

const loading = () => {
    return (
        <div role="status" className='flex justify-center items-center h-screen'>

            <span className="loading loading-spinner text-primary loading-xl"></span>

        </div>
    );
};

export default loading;