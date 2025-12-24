import React from "react";
import Slider from "react-slick";

const TestimonialData = [
  {
    id: 1,
    name: "Abel",
    text: "means to provide brief information, feedback, or a reminder, either by writing a short message (like a sticky note) or by verbally offering suggestions/critique in a collaborative way (e.g., a director giving notes on a script). It can also refer to the Give A Note Foundation, a non-profit supporting music education",
    img: "https://picsum.photos/101/101",
  },
  {
    id: 2,
    name: "Haile",
    text: "means to provide brief information, feedback, or a reminder, either by writing a short message (like a sticky note) or by verbally offering suggestions/critique in a collaborative way (e.g., a director giving notes on a script). It can also refer to the Give A Note Foundation, a non-profit supporting music education",
    img: "https://picsum.photos/102/102",
  },
  {
    id: 3,
    name: "Dagmawit",
    text: "means to provide brief information, feedback, or a reminder, either by writing a short message (like a sticky note) or by verbally offering suggestions/critique in a collaborative way (e.g., a director giving notes on a script). It can also refer to the Give A Note Foundation, a non-profit supporting music education",
    img: "https://picsum.photos/103/103",
  },
];
const Testimonial = () => {
  var settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 2500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 100,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive:[
        {
            breakpoint:10000,
            settings:{
                slidetsToShow:2,
                slidetsToScroll:1,
                infinite:true
            }
        },
        {
            breakpoint:1024,
            settings:{
                slidetsToShow:2,
                slidetsToScroll:1,
                initialSlide:2
            }
        },
        {
            breakpoint:640,
            settings:{
                slidetsToShow:1,
                slidetsToScroll:1,
            }
        },
    ]
  };
  return (
    <div className="py-10">
      <div className="p-1">
        {/* header Section */}
        <div className="text-center mb-10 max-w-100 mx-auto">
          <p
            className="text-sm bg-clip-text text-transparent
    bg-linear-to-r from-cyan-500 to-pink-500"
          >
            Testimonial
          </p>
          <h1 className="text-3xl font-bold">Testimonial </h1>
          <p className="text-xs text-gray-500">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.Est
            perspiciatis doloribus veritatis natus optio saepe nam accusantium
            sequi rem, consequatur, numquam error, id quod fugit nisi quos ut
            eius in.
          </p>
        </div>
      </div>
      {/* Testimonial Section */}
      <Slider {...settings}>
        {TestimonialData.map(({ id, name, text, img}) => {
          return (
            <div key={id} className="my-6 ">
              <div
                className=" flex flex-col justify-center items-center gap-4
               text-center shadow-lg p-4 mx-4 rounded-xl bg-cyan-300/20 relative"
              >
                <img src={img} alt="" className="rounded-full block mx-auto"/>
                <h1 className="text-xl font-bold">{name}</h1>
                <p className="text-gray-500 text-sm">{text}</p>
                <p className="text-black/20 text-9xl font-serif line-clamp-2 absolute top-0 right-10 max-sm:right-0 max-sm:top-0 max-sm:line-clamp-2">,</p>
              </div>
            </div>
          );
        })}
      </Slider>
    </div>
  );
};

export default Testimonial;
