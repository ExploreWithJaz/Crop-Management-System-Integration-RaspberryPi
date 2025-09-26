import Header from "@/components/layout/Header";
import React from 'react'
import Widget from "@/components/ui/Widget";

function page() {
  return (
    <>
      <Header />
      <div className="max-w-[1536px] m-auto p-10">
        <h1 className="text-3xl font-bold text-[#38423F]">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4">
          <Widget variant="primary" size="large" className="flex flex-col items-center justify-center">
            <span role="img" aria-label="droplet" className="text-2xl mr-2">💧</span>
            <h2 className="text-xl font-semibold text-[#d1e2e0]">Soil Moisture</h2>
            <p className="text-3xl text-[#92b62b] font-bold">45%</p>
          </Widget>
          <Widget variant="primary" size="large" className="flex flex-col items-center justify-center">
            <span role="img" aria-label="thermometer" className="text-2xl mr-2">🌡️</span>
            <h2 className="text-xl font-semibold text-[#d1e2e0]">Temperature</h2>
            <p className="text-3xl text-[#92b62b] font-bold">22°C</p>
          </Widget>
          <Widget variant="primary" size="large" className="flex flex-col items-center justify-center">
            <span role="img" aria-label="humidity" className="text-2xl mr-2">💦</span>
            <h2 className="text-xl font-semibold text-[#d1e2e0]">Humidity</h2>
            <p className="text-3xl text-[#92b62b] font-bold">60%</p>
          </Widget>
          <Widget variant="primary" size="large" className="flex flex-col items-center justify-center">
            <span role="img" aria-label="clock" className="text-2xl mr-2">⏰</span>
            <h2 className="text-xl font-semibold text-[#d1e2e0]">Next Irrigation</h2>
            <p className="text-3xl text-[#92b62b] font-bold">In 3 hours</p>
          </Widget>
          <Widget variant="primary" size="large" className="flex flex-col items-center justify-center">
            <span role="img" aria-label="sun" className="text-2xl mr-2">☀️</span>
            <h2 className="text-xl font-semibold text-[#d1e2e0]">Weather Forecast</h2>
            <p className="text-3xl text-[#92b62b] font-bold">Sunny, 25°C</p>
          </Widget>
        </div>
      </div>
    </>
  )
}

export default page