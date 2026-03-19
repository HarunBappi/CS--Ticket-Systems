import React from 'react';

const Footer = () => {
    return (
        <div className='flex flex-col w-11/12 mx-auto gap-10 py-5'>
           <div className='flex flex-col lg:flex-row gap-10 py-5'>
                 {/* Company Name & Title */}
            <div className='flex-1 space-y-3'>
                <h1 className='text-2xl font-bold'>CS— Ticket Systems</h1>
                <p className='text-[10px] text-gray-400'>Streamline your support with CS— Ticket Systems, a powerful solution to manage customer requests faster, smarter, and more efficiently. Keep all your queries organized in one place and ensure a smooth, stress-free workflow from start to resolution.</p>
            </div>
            {/* Company Link */}
            <div className='space-y-3'>
                <h2 className='text-2xl font-bold'>Company</h2>
                <ul className='space-y-2 text-xs text-gray-400'>
                    <li>About Us</li>
                    <li>Our Mission</li>
                    <li>Contact Saled</li>
                </ul>
            </div>
            {/* Services */}
             <div className='space-y-3'>
                <h2 className='text-2xl font-bold'>Services</h2>
                <ul className='space-y-2 text-xs text-gray-400'>
                    <li>Products & Services</li>
                    <li>Coustomer stories</li>
                    <li>Download Apps</li>
                </ul>
            </div>
            {/* Information */}
             <div className='space-y-3'>
                <h2 className='text-2xl font-bold'>Information</h2>
                <ul className='space-y-2 text-xs text-gray-400'>
                    <li>Privacy Policy</li>
                    <li>Terms & Conditions</li>
                    <li>Join Us</li>
                </ul>
            </div>
            {/* Social */}
            <div className='space-y-3'>
                <h2 className='text-2xl font-bold'>Social Links</h2>
                <ul className='space-y-2 text-sm text-gray-400'>
                    <li className='flex items-center gap-2'><i className="fa-brands fa-x-twitter bg-white p-2 rounded-full text-black"></i><p className='text-xs'>@CS— Ticket Systems</p></li>
                    <li className='flex items-center gap-2'><i className="fa-brands fa-linkedin-in bg-white p-2 rounded-full text-black"></i><p className='text-xs'>@CS— Ticket Systems</p></li>
                    <li className='flex items-center gap-2'><i className="fa-brands fa-facebook-f bg-white p-2 rounded-full text-black"></i><p className='text-xs'>@CS— Ticket Systems</p></li>
                    <li className='flex items-center gap-2'><i className="fa-solid fa-envelope bg-white p-2 rounded-full text-black"></i><p className='text-xs'>@CS— Ticket Systems</p></li>
                </ul>
            </div>
           </div>

           {/* copyRight */}
           <div className='border-t border-gray-600 text-center text-xs py-2'>
                <p>&copy;  2025 CS — Ticket System. All rights reserved.</p>
           </div>
        </div>
    );
};

export default Footer;