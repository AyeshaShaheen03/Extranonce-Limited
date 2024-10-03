"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import SectionTitle from "../Common/SectionTitle";
import "./carousel.css"

const Carousel = () => {
  const t = useTranslations("Carousel");

  useEffect(() => {
    const init = async () => {
      const { Carousel, initTWE } = await import("tw-elements");
      initTWE({ Carousel });
    };
    init();
  }, []);

  return (
<>
      {/* <div className="container ">
        <SectionTitle
          title={t("title")}
          paragraph={t("desc")}
          center
          mb="80px"
        />
      </div> */}

      <div 
        id="carouselExampleCaptions"
        className="relative mt-0"
        data-twe-carousel-init
        data-twe-ride="carousel ">

        {/* Carousel indicators */}
        <div
          className="absolute bottom-0 left-0 right-0 z-[2] mx-[15%] mb-16 md:mb-10 flex list-none justify-center p-0 mt-0"
          data-twe-carousel-indicators
        >
          <button
            type="button"
            data-twe-target="#carouselExampleCaptions"
            data-twe-slide-to="0"
            data-twe-carousel-active
            className="mx-[3px] h-[8px] w-[8px]  rounded-full flex-initial cursor-pointer border-0 bg-green-700 opacity-70 transition-opacity duration-[600ms] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] motion-reduce:transition-none"
            aria-current="true"
            aria-label={t("slide1_text")}
          ></button>
          <button
            type="button"
            data-twe-target="#carouselExampleCaptions"
            data-twe-slide-to="1"
            className="mx-[3px] h-[8px]  w-[8px] rounded-full flex-initial cursor-pointer border-0 bg-green-700 opacity-50 transition-opacity duration-[600ms] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] motion-reduce:transition-none"
            aria-label={t("slide2_text")}
          ></button>
          <button
            type="button"
            data-twe-target="#carouselExampleCaptions"
            data-twe-slide-to="2"
            className="mx-[3px] h-[8px]  w-[8px] rounded-full flex-initial cursor-pointer border-0 bg-green-700 opacity-50 transition-opacity duration-[600ms] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] motion-reduce:transition-none"
            aria-label={t("slide3_text")}
          ></button>
        </div>

        {/* Carousel items */}
        <div
          className="relative w-full mt-12  overflow-hidden after:clear-both after:block after:content-['']" style={{ height: '500px' }}
        >
          {/* First item */}
          <div
            className="flex flex-wrap relative float-left -mr-[100%] w-full transition-transform duration-[1100ms] ease-in-out motion-reduce:transition-none "
            data-twe-carousel-active
            data-twe-carousel-item
            style={{ backfaceVisibility: "hidden", height: '100%' }}
          >
            <div className="flex flex-col md:flex-row w-full h-full items-center">
              <div className="w-full md:w-1/2 p-5 md:p-6 md:ml-8 img-container flex justify-center  ">
                <img
                  src="images/carousel/data_analytics.svg"
                  className="h-auto object-cover w-[60%] md:w-[75%]"
                  alt="..."
                />
              </div>
              <div className="flex   md:w-1/2">
                <div className="w-full mb-20 md:mb-0 carousel-text-container
              md:mr-20 lg:mr-32 px-10 md:px-0 flex justify-center items-center text-center text-black">
                  <p className="text-xl font-bold  text-[#475765] dark:text-white lg:text-2xl">

                    {t("slide1_text")}
                  </p>
                </div>
                {/* <div className="w-1/6">Margin effect</div> */}
              </div>
            </div>
          </div>

          {/* Second item */}
          <div
            className="relative float-left -mr-[100%] hidden w-full transition-transform duration-[1100ms] ease-in-out motion-reduce:transition-none "
            data-twe-carousel-item
            style={{ backfaceVisibility: "hidden",height: '100%'  }}
          >
            <div className="flex flex-col md:flex-row w-full h-full items-center">
              <div className="w-full md:w-1/2 p-5 md:p-6 md:ml-8 flex img-container justify-center">
                <img
                  src="images/carousel/pie_chart.svg"
                  className="h-auto w-[60%] md:w-[75%]"
                  alt="..."
                />
              </div>
              <div className="flex md:w-1/2">
                <div className="w-full mb-20 md:mb-0 carousel-text-container
              md:mr-20 lg:mr-28 px-10 md:px-0  flex justify-center items-center text-center text-black">
                  <p className="text-xl font-bold  text-[#475765] dark:text-white lg:text-2xl ">
                    {t("slide2_text")}</p>
                </div>
                {/* <div className="w-1/6">Margin effect</div> */}
              </div>
            </div>
          </div>

          {/* Third item */}
          <div
            className="relative float-left -mr-[100%] hidden w-full transition-transform duration-[1100ms] ease-in-out motion-reduce:transition-none "
            data-twe-carousel-item
            style={{ backfaceVisibility: "hidden",height: '100%'  }}
          >
            <div className="flex flex-col md:flex-row w-full h-full items-center">
              <div className="w-full md:w-1/2 p-5 md:p-2  md:ml-8 img-container flex justify-center">
                <img
                  src="images/carousel/report_presentation.svg"
                  className="h-auto w-[60%] md:w-[75%]"
                  alt="..."
                />
              </div>
              <div className="flex  md:w-1/2">
                <div className="w-full mb-20 md:mb-0 carousel-text-container
              md:mr-20 lg:mr-32 px-10 md:px-0 flex justify-center items-center text-center text-black">
                  <p className="text-xl font-bold  text-[#475765] dark:text-white lg:text-2xl ">
                    {t("slide3_text")}</p>
                </div>
                {/* <div className="w-1/6">Margin effect</div> */}
              </div>
            </div>
          </div>
        </div>

        {/* Carousel controls - prev item */}
        <button
          className="absolute bottom-0 left-0 top-0 z-[1] flex w-[15%] items-center justify-center border-0 bg-none p-0 text-center text-green-700 opacity-50 transition-opacity duration-150 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] hover:text-green-700 hover:no-underline hover:opacity-90 hover:outline-none focus:text-green-700 focus:no-underline focus:opacity-90 focus:outline-none motion-reduce:transition-none"
          type="button"
          data-twe-target="#carouselExampleCaptions"
          data-twe-slide="prev"
        >
          <span className="inline-block h-8 w-8">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
              className="h-8 w-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </span>
          <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
            {t("previous")}
          </span>
        </button>

        {/* Carousel controls - next item */}
        <button
          className="absolute bottom-0 right-0 top-0 z-[1] flex w-[15%] items-center justify-center border-0 bg-none p-0 text-center text-green-700 opacity-50 transition-opacity duration-150 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] hover:text-green-700 hover:no-underline hover:opacity-90 hover:outline-none focus:text-green-700 focus:no-underline focus:opacity-90 focus:outline-none motion-reduce:transition-none"
          type="button"
          data-twe-target="#carouselExampleCaptions"
          data-twe-slide="next"
        >
          <span className="inline-block h-8 w-8">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
              className="h-8 w-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </span>
          <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
            {t("next")}
          </span>
        </button>
      </div>
      </>
      );
};

      export default Carousel;
