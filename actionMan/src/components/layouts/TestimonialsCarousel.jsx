import React, { useState } from "react";

const TestimonialsCarousel = () => {
  const [testimonialActive, setTestimonialActive] = useState(2);

  const testimonials = [
    {
      id: 1,
      text: "Спасибо вам большое за яркие эмоции, сын весь вечер танцует и говорит что хочет стать брейк-дансером",
      name: "Алия",
      title: "Мама Равиля, г. Менделеевск",
      initials: "А"
    },
    {
      id: 2,
      text: "Эмоции зашкаливали! Интерактивы – просто огонь!",
      name: "Олег Владимирович",
      title: "Папа Артема, г. Нижнекамск",
      initials: "ОВ"
    },
    {
      id: 3,
      text: "Нам очень понравилось, что дети были не просто зрителями а участвовали вместе с артистами, интересный формат. спасибо",
      name: "Рания Фаргатовна",
      title: "Мама Тахира, с. Алексеевское",
      initials: "РФ"
    }
  ];

  const handlePrev = () => {
    setTestimonialActive(testimonialActive === 1 ? testimonials.length : testimonialActive - 1);
  };

  const handleNext = () => {
    setTestimonialActive(testimonialActive >= testimonials.length ? 1 : testimonialActive + 1);
  };

  const activeTestimonial = testimonials.find(t => t.id === testimonialActive);

  return (
    <div className=" h-full   ">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-3  h-full ">
        {/* Left side - Title and navigation */}
        <div className="relative rounded-2xl overflow-hidden w-full p-6   flex flex-col items-center justify-start">
          
          <div className="absolute hidden top-24 left-4 z-10 w-40 h-40    rounded-2xl text-mint opacity-50 bg-[radial-gradient(circle,currentColor_1px,transparent_1px)] bg-[length:10px_10px] "></div>

          <div className="relative text-5xl md:text-9xl font-bold text-mint  leading-tight tracking z-20">
            <span className="md:block">ОT</span>
            <span className="md:block">ЗЫ</span>
            <span className="md:block">ВЫ</span>

          </div>

          <div className="absolute  right-0 bottom-0 mr-4  w-full mb-4 hidden md:flex justify-center">
            <button 
              onClick={handlePrev}
              className="rounded-l-full  border-mint border hover:bg-naples hover:text-jet   font-bold w-12 h-10"
            >
              &#8592;
            </button>
            <button 
              onClick={handleNext}
              className="rounded-r-full border  hover:bg-naples hover:text-jet font-bold w-12 h-10"
            >
              &#8594;
            </button>
          </div>
        </div>

        {/* Right side - Testimonial content */}
        <div className=" rounded-2xl overflow-hidden">
          <div className="flex flex-col h-full relative ">
            {/* Quote icon */}
            <div className="absolute top-0 left-0 mt-3 ml-4 md:mt-5 md:ml-12">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="text-tomato/50 fill-current w-12 h-12 md:w-16 md:h-16" 
                viewBox="0 0 24 24"
              >
                <path d="M6.5 10c-.223 0-.437.034-.65.065.069-.232.14-.468.254-.68.114-.308.292-.575.469-.844.148-.291.409-.488.601-.737.201-.242.475-.403.692-.604.213-.21.492-.315.714-.463.232-.133.434-.28.65-.35.208-.086.39-.16.539-.222.302-.125.474-.197.474-.197L9.758 4.03c0 0-.218.052-.597.144C8.97 4.222 8.737 4.278 8.472 4.345c-.271.05-.56.187-.882.312C7.272 4.799 6.904 4.895 6.562 5.123c-.344.218-.741.4-1.091.692C5.132 6.116 4.723 6.377 4.421 6.76c-.33.358-.656.734-.909 1.162C3.219 8.33 3.02 8.778 2.81 9.221c-.19.443-.343.896-.468 1.336-.237.882-.343 1.72-.384 2.437-.034.718-.014 1.315.028 1.747.015.204.043.402.063.539.017.109.025.168.025.168l.026-.006C2.535 17.474 4.338 19 6.5 19c2.485 0 4.5-2.015 4.5-4.5S8.985 10 6.5 10zM17.5 10c-.223 0-.437.034-.65.065.069-.232.14-.468.254-.68.114-.308.292-.575.469-.844.148-.291.409-.488.601-.737.201-.242.475-.403.692-.604.213-.21.492-.315.714-.463.232-.133.434-.28.65-.35.208-.086.39-.16.539-.222.302-.125.474-.197.474-.197L20.758 4.03c0 0-.218.052-.597.144-.191.048-.424.104-.689.171-.271.05-.56.187-.882.312-.317.143-.686.238-1.028.467-.344.218-.741.4-1.091.692-.339.301-.748.562-1.05.944-.33.358-.656.734-.909 1.162C14.219 8.33 14.02 8.778 13.81 9.221c-.19.443-.343.896-.468 1.336-.237.882-.343 1.72-.384 2.437-.034.718-.014 1.315.028 1.747.015.204.043.402.063.539.017.109.025.168.025.168l.026-.006C13.535 17.474 15.338 19 17.5 19c2.485 0 4.5-2.015 4.5-4.5S19.985 10 17.5 10z" />
              </svg>
            </div>

            {/* Testimonial text */}
            <div className="h-full relative z-10">
              <div className={`transition-opacity duration-300 ${testimonialActive === activeTestimonial?.id ? 'opacity-100' : 'opacity-0 hidden'}`}>
                <p className="text-mint serif font-normal italic px-6 py-6 md:px-16 md:py-10 text-xl md:text-2xl">
                  {activeTestimonial?.text}
                </p>
              </div>
            </div>

            {/* Navigation dots */}
            <div className="flex my-4 justify-center items-center">
              {testimonials.map((testimonial) => (
                <button 
                  key={testimonial.id}
                  onClick={() => setTestimonialActive(testimonial.id)}
                  className={`text-center font-bold shadow-xs focus:outline-none focus:shadow-outline inline-block rounded-full mx-2 transition-all duration-300 ${
                    testimonialActive === testimonial.id
                      ? 'h-16 w-16 opacity-100 bg-naples text-hunter'
                      : 'h-12 w-12 opacity-25 bg-naples text-gray-600'
                  }`}
                >
                  {testimonial.initials}
                </button>
              ))}
            </div>

            {/* Testimonial info */}
            <div className="flex justify-center px-6 pt-2 pb-6 md:py-6">
              <div className="text-center">
                <h2 className="text-sm md:text-base font-bold text-mint leading-tight">
                  {activeTestimonial?.name}
                </h2>
                <small className="text-mint/80 text-xs md:text-sm truncate">
                  {activeTestimonial?.title}
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsCarousel;