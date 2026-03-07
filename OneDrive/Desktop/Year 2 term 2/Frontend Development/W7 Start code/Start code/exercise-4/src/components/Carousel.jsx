import React, {useState} from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export const Carousel = ({ images }) => {
  /* You will need to  use  state to mnage the current image */
  const [current, setCurrent] = useState(0);
  const length = images.length;
  /* You will need to hanle the click on left and right button */
  const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
  };
  /* You will need to manage the cases when we are on the last image or first image*/
  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1: current -1);
  };
  if(!Array.isArray(images) || images.length <= 0){
    return null;
  }
  return (
    <div className="carousel">
      <BsArrowLeftCircleFill className="arrow arrow-left" onClick={prevSlide}/>

      {/* YOu will need to display the current image, not the first one.. */}
      <img src={images[current].src} alt={images[current].alt} className="slide" />

      <BsArrowRightCircleFill className="arrow arrow-right" onClick={nextSlide} />
    </div>
  );
};
