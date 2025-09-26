import React from 'react'

function Header() {
    return (
        <div className='bg-[#455a4d]'>
            <div className='flex justify-between items-center p-4 max-w-[1600px] m-auto text-white'>
                <div className='flex items-center space-x-4 font-bold text-[#92b62b] text-2xl'>
                    <img className='w-12 h-12' src="https://img.pikbest.com/png-images/20241029/an-agriculture-logo-sun-and-crops-icon_11024322.png!sw800" alt="IoT Crop Manager Logo" />
                    <h3>IoT Crop Manager</h3>
                </div>
                <div className='space-x-4 text-[#d1e2e0] font-bold'>
                    <a href="">Dashboard</a>
                    <a href="">Forecasts</a>
                    <a href="">Recommendations</a>
                    <a href="">Alerts</a>
                </div>
            </div>
        </div>
    )
}

export default Header