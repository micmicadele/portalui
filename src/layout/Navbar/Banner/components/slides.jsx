import img_1 from "@assets/banner/Slide_1.jpg";
import img_2 from "@assets/banner/Slide_2.jpg";
import img_3 from "@assets/banner/Slide_3.jpg";
import img_4 from "@assets/banner/Slide_4.jpg";
import img_5 from "@assets/banner/Slide_5.jpg";
import img_6 from "@assets/banner/Slide_6.jpg";
import img_7 from "@assets/banner/Slide_7.jpg";
import React from "react";
import { Fade } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// import { useGetNewUserQuery } from "../services/getNewUser";

const fadeImages = [
  {
    url: img_1,
    caption: "First Slide",
  },
  {
    url: img_2,
    caption: "Second Slide",
  },
  {
    url: img_3,
    caption: "Third Slide",
  },
  {
    url: img_4,
    caption: "Fourth Slide",
  },
  {
    url: img_5,
    caption: "Fifth Slide",
  },
  {
    url: img_7,
    caption: "Sixth Slide",
  },
];

const settings = {
  dots: true,
  infinite: true,
  speed: 200,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: false,
};

const slides = () => {
  return (
    <>
      <div className=" p-4 bg-white rounded-md w-full sm:w-2/3 md:w-3/4 lg:w-4/5">
        {/* <div className="slide-container"> */}
        <Slider {...settings}>
          {fadeImages.map((fadeImage, index) => (
            <div key={index}>
              <img
                className="m-auto "
                style={{ width: "80%" }}
                src={fadeImage.url}
              />
            </div>
          ))}
        </Slider>
        {/* </div> */}
      </div>
    </>
  );
  // }
};

export default slides;
