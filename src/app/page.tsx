import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import Blog from "@/components/Blog";
import Brands from "@/components/Brands";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Video from "@/components/Video";
import { Metadata } from "next";
import Carousel from "@/components/Carousel/carousel";
import Head from "next/head";
import SharePost from "@/components/Blog/SharePost";
import BlogDetailsPage from "./blog-details/page";
import SingleBlog from "@/components/Blog/SingleBlog";
import TagButton from "@/components/Blog/TagButton";
import NewsLatterBox from "@/components/Contact/NewsLatterBox";

export const metadata: Metadata = {
  title: "Extranonce",
  description: "Empowering Your Business with Innovative Solutions.",
};
{/* <link rel="icon" href="/favicon_test.ico"></link> */ }
export default function Home() {
  return (
    <>
      {/* <Head>
        <title>MaisanInnovations.com</title>
        <meta
          name="dhye"
          content="Empowering Your Business with Innovative Solutions."
        />
        <link rel="icon" href="/favicon_test.ico" />
      </Head> */}

      <ScrollUp />
      <Hero />
      <Features />
      {/* <Carousel /> */}
      {/* <Brands /> */}
      <AboutSectionTwo />
      <Video />
      {/* <AboutSectionOne /> */}
      {/* <Testimonials /> */}
      {/* <Pricing /> */}
      {/* <Blog /> */}
      {/* <Contact /> */}
    </>
  );
}
