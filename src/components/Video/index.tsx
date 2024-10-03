"use client";

import Image from "next/image";
import { useState } from "react";
import SectionTitle from "../Common/SectionTitle";
import { FaEnvelope, FaWhatsapp } from 'react-icons/fa';

import { useTranslations } from "next-intl";
// import ModalVideo from "react-modal-video";

const Video = () => {
  const t = useTranslations("Video");
  const a = useTranslations("Actions");

  const [isOpen, setOpen] = useState(false);

  return (
    <section className="relative z-10 py-16 md:py-20 lg:py-28">
      <div className="container ">

        <SectionTitle
          title={t("title")}
          paragraph={t("desc")}
          center
          mb="80px"
        />



        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">

              <a
                href="https://wa.me/00447723236236"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '10px 20px',
                  color: 'white',
                  // backgroundColor: '#537293',
                  backgroundColor: "#065F46",
                  opacity: 0.8,
                  borderRadius: '5px',
                  textDecoration: 'none',
                  fontSize: '18px',
                }}
              >
                <FaWhatsapp style={{ marginRight: '5px', marginLeft: '5px' }} />
                {a("whatsapp")}
              </a>


            </div>

          </div>
        </div>


      </div>

      {/* <div className="absolute bottom-0 left-0 right-0 z-[-1] h-full w-full bg-[url(/images/video/Untitled-design.svg)] bg-cover bg-center bg-no-repeat "></div> */}
      <div className="absolute bottom-0 left-0 right-0 z-[-1] h-full w-full bg-[url(/images/video/shape.svg)] bg-cover bg-center bg-no-repeat"></div>
    </section>
  );
};

export default Video;
