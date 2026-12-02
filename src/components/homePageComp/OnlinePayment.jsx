import React from "react";
import bgVideo from "/video-1.webm";

import { Button } from "../homePageComp/WhoAre";

function OnlinePayment() {
  return (
    <section className="sticky top-0 min-h-screen  w-full flex justify-center items-center">
      <video
        autoPlay
        loop
        muted
        preload="metadata"
        className="absolute top-0 left-0  object-cover contrast-125 brightness-50 min-h-screen w-full "
        loading="lazy"
      >
        <source src={bgVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="relative z-30 flex flex-col justify-center items-center max-sm:items-start  gap-7 p-10 px-16 max-md:px-10 max-sm:px-7 ">
        <h2 className="text-4xl text-amber-100 text-center max-md:text-3xl max-sm:text-2xl max-sm:text-left w-full">Fly4Season - Paragliding Gudauri</h2>
        <p className="text-center text-amber-50 text-xl font-poppins tracking-wide leading-9 max-w-[1000px] max-md:text-lg max-sm:text-md max-lg:leading-7 max-sm:text-left  ">
Our team has over 10 years of experience. Safety is our top priority. Our pilots are highly experienced, internationally licensed, and insured. We use certified, high-quality equipment to ensure a safe and unforgettable paragliding experience.        </p>
        <a onClick={() => {
          gtag('event', 'conversion', { send_to: 'AW-16757016586/8RNyCL-Z5sMdEIqQr7Y-' });
        }} href="https://api.whatsapp.com/send/?phone=%2B995598555791&text&type=phone_number&app_absent=0" target="_blank"><Button className='text-4xl' value='Book Now' bg='amber-100' /></a>
      </div>
    </section>
  );
}

export default OnlinePayment;
