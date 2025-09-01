"use client";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const data = [
  {
    name: "Sophie K.",
    quote:
      "“Before Finance Forward, I didn’t really know how money worked. Now I actually help my parents plan our weekly grocery budget, and I even started saving up for a new bike! The workshops made learning about money fun and easy. I feel more confident about my future.”",
  },
  {
    name: "Alex J.",
    quote:
      "“My daughter came home from a Finance Forward session excited about creating her own budget. We sat down as a family and started talking about finances more openly. I wish I had this kind of education when I was her age. It’s giving her the skills and confidence to be independent.”",
  },
  {
    name: "Jamie L.",
    quote: "“I used to think finance was just for adults, but now I get it — it’s for everyone. I learned how to make smart choices with my money and even opened a savings account. Finance Forward made me realize I can control my future one dollar at a time.”",
  },
  {
    name: "Taylor M.",
    quote: "“Programs like Finance Forward make a huge difference in communities like ours. My son came home talking about investing and how compound interest works — and he’s only 13! It’s empowering to see him take initiative and feel proud of what he’s learning. I’m grateful this resource exists.”",
  },
  {
    name: "Jordan R.",
    quote: "“Finance Forward changed the way I think about money. I now track every dollar I spend and have a savings goal for college. It even inspired me to take business and economics classes at school. This program gave me the financial tools I never got in a classroom.”",
  },
];

export default function TestimonialCarousel() {

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 6000,
    cssEase: "ease-in-out"
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 py-12 bg-tertiary">
      <h2 className="text-4xl font-bold text-white/90">Testimonials</h2>
      <div className="relative w-full max-w-7xl overflow-hidden">
    <div className='w-3/4 m-auto'>
      <div className="mt-8">
      <Slider {...settings}>
        {data.map((d) => (
          <div key={d.name} className="backdrop-blur-md bg-white/80 border border-white/20 rounded-xl shadow-md h-full rounded-xl">
            <div className='h-42 flex justify-center items-center rounded-t-xl'>
               <img src="/coin.png" alt="" className="h-33 w-33 rounded-full rotatesmall"/> 
            </div>

            <div className="flex flex-col items-center justify-center gap-4 p-4">
              <p className="text-xl font-semibold text-emerald-600">{d.name}</p>
              <p className="text-center italic text-four">{d.quote}</p>
            </div>
          </div>
        ))}
      </Slider>
      </div>
    </div>
    </div>
    </div>
  );
}