import React from "react";
import banner1 from '../../assets/logo.png'

const Banner = ({taskStatus, resolved}) => {
  return (
    <div className="w-10/12 mx-auto flex flex-col lg:flex-row justify-between pt-10 gap-7 pb-6">
        {/* Progress */}
      <div
        className="relative bg-cover bg-center w-full h-48 rounded-lg"
        style={{ backgroundImage: `url(${banner1})` }}
      >
        <div className="absolute inset-0 bg-linear-to-r
         from-[#632EE3]/95 to-[#9F62F2]/95 rounded-lg"></div>
        <div className="relative flex flex-col items-center justify-center text-white z-10 h-full gap-3 text-3xl font-bold">
            <h1>In Progress</h1>
            <p>{taskStatus}</p>
        </div>
      </div>
      {/* Resolved */}
      <div
        className="relative bg-cover bg-center w-full h-48 rounded-lg"
        style={{ backgroundImage: `url(${banner1})` }}
      >
        <div className="absolute inset-0 bg-linear-to-r
         from-[#54CF68]/95 to-[#00827A]/95 rounded-lg"></div>
        <div className="relative flex flex-col items-center justify-center text-white z-10 h-full text-3xl font-bold">
            <h1>Resolved</h1>
            <p>{resolved}</p>
        </div>
      </div>
    </div>
  );
};

export default Banner;
