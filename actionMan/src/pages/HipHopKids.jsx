import React from "react";
import GeistText from "../components/GeistText";
import GridLayout from "../components/layouts/GridLayout";
import ContactCard from "../components/layouts/ContactCard";
import GridLayoutLeft from "../components/layouts/GridLayoutleft";
import SlideShow from "../components/layouts/SlideShow";
import TestimonialsCarousel from "../components/layouts/TestimonialsCarousel";

const HipHopKids = () => {
  // Функция для скролла в начало
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth" // Плавная прокрутка
    });
  };

  return (
    <>
      <GridLayout>
        {/* GeistText обернут в контейнер для контроля высоты на мобильных */}
        <div className="min-h-[400px] md:min-h-[630px]">
          <GeistText 
            text={["Хип", "Хоп", "Kids"]}
            textColor="text-tomato"
            subtext={["Детская интерактивная","шоу программа от чемпионов","по брейк-дансу"]}
            subtextClass="text-mint/70 pt-14"
          />
        </div>

        <div className="flex flex-col justify-center">
          <div className="border-2 z-10 rounded-2xl overflow-hidden shadow-[-8px_18px_56px_rgba(0,0,0,0.8)]">
            <SlideShow />
          </div>
          <div className="p-7 relative gap-7 pt-3 flex flex-col">
            <h2 className="text-2xl">
              Настоящее погружение <br />в хип-хоп культуру!
            </h2>
            <p className="text-xl leading-6 text-mint/80">
              Дети участников СВО и дети с ограниченными возможностями –
              вход бесплатный!
            </p>
          </div>
        </div>

        <div className="bg-mint overflow-hidden min-h-[213px] text-jet text-5xl flex items-end justify-start text-center md:row-span-1 rounded-2xl order-1 md:order-2 border-2 ">
          <iframe
            src="https://vk.com/video_ext.php?oid=-153291575&id=456239025&hash=82bb6380d33ad0cb"
            width="100%"
            height="100%"
            allowFullScreen
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            title="Видео о хип-хоп программе"
          ></iframe>
        </div>

        <div className="bg-transparent border-2 relative min-h-[200px] md:min-h-0 text-naples flex items-end justify-between text-center p-7 md:row-span-1 rounded-2xl order-2 md:order-1">
          <ContactCard />
        </div>
      </GridLayout>

      <GridLayoutLeft>
        <div className="relative min-h-[630px] overflow-hidden font-bold text-white flex items-end justify-start text-3xl p-7 pb-0 md:row-span-1 rounded-2xl">
          <div className="absolute inset-0 bg-[url('/хип_хоп_дети.png')] bg-cover bg-center rounded-2xl"></div>
          <span className="relative z-10 rounded-2xl text-naples p-5">
          </span>
        </div>

        <div className="p-7 rounded-2xl border-2 uppercase">
          <h2 className="text-[9rem] leading-[.8] pb-7 text-naples text-justify font-bold">
            <span>В про</span><br />
            <span>грам</span><br />
            <span>ме</span>
          </h2>
          <div className="flex flex-wrap gap-2 text-naples text-sm">
            <div className="p-2 px-6 rounded-full border-naples border font-bold">
              Брейк-данс шоу от чемпионов
            </div>
            <div className="p-2 px-6 rounded-full border-naples border font-bold">
              Мастер-классы
            </div>
            <div className="p-2 px-6 rounded-full border-naples border font-bold">
              Рэп
            </div>
            <div className="p-2 px-6 rounded-full border-naples border font-bold">
              Битбокс
            </div>
            <div className="p-2 px-6 rounded-full border-naples border font-bold">
              Танцевальный батл
            </div>
            <div className="p-2 px-6 rounded-full border-naples border font-bold">
              Фотосессия с артистами
            </div>
            <div className="p-2 px-6 rounded-full border-naples border font-bold">
              Подарки всем участникам!
            </div>
          </div>
        </div>
        
        <div className="md:row-start-2 md:col-span-2 rounded-2xl border-2 overflow-hidden min-h-[500px] bg-gradient-to-r from-transparent to-jet">
          <TestimonialsCarousel />
        </div>
      </GridLayoutLeft>
      
      <GridLayout>
        <div className="bg-transparent border-2 relative min-h-[200px] text-naples flex items-end justify-between text-center p-7 rounded-2xl">
          <ContactCard />
        </div>
        
        {/* Кнопка для возврата в начало с плавной прокруткой */}
        <button
          className="border-2 rounded-2xl flex justify-center items-center text-7xl text-tomato cursor-pointer hover:bg-jet/20 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-tomato"
          onClick={scrollToTop}
          aria-label="Вернуться в начало страницы"
        >
          ⇪
        </button>
      </GridLayout>
    </>
  );
};

export default HipHopKids;