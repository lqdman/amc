import React from "react";
import GridLayout from "./GridLayout";

const Footer = () => {
  return (
    <GridLayout>
      {/* Первый крупный элемент */}
      <div className="text-mint flex flex-wrap items-center justify-start text-5xl border-mint border-2 uppercase font-bold p-7 md:row-span-1 rounded-2xl whitespace-pre-line">
        Энергия
        <br />
        которая
        <br />
        вдохновляет
      </div>

      {/* Второй крупный элемент с изображением на фоне */}
      <div className="relative overflow-hidden font-bold bg-hunter text-white flex items-end justify-start text-7xl p-7 pb-0 md:row-span-1 rounded-2xl ">
        <div className="absolute inset-0 -translate-y-32 bg-[url('/prorecty.jpg')] bg-cover bg-center rounded-2xl"></div>
        <span className="relative z-10 rounded-2xl text-naples p-5 bg-hunter">
          Pro
          <br />
          екты
        </span>
      </div>

      {/* Первый маленький элемент */}
      <div className="bg-tomato text-mint flex items-start justify-start text-2xl text-center p-7 md:row-span-1 rounded-2xl">
        <img
          src="/images/phone-icon.svg"
          alt="Phone Icon"
          className="w-8 h-8 mr-2"
        />
        <div className="bg-gray-800 py-2 px-10 rounded-full">Позвонить</div>
      </div>

      {/* Второй маленький элемент */}
      <div className="bg-mint text-jet flex items-end justify-start text-2xl text-center p-7 md:row-span-1 rounded-2xl">
        12834 FITNESS LN
      </div>
    </GridLayout>
  );
};

export default Footer;
