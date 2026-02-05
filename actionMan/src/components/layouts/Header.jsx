import React from "react";
import { FaPhoneVolume, FaVk, FaTelegramPlane } from "react-icons/fa"; // Иконки из react-icons

const Header = () => {
  return (
    <header className="">
      {/* Изменен фон на темный */}
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Название компании */}
        <div className="text-xl font-bold text-gray-400 hover:text-gray-100 transition-colors duration-200">
          Action Man
        </div>

        {/* Меню страниц */}
        <nav className="hidden md:flex space-x-6">
          <a
            href="#about"
            className="text-gray-400 hover:text-gray-100 transition-colors duration-200"
          >
            О нас
          </a>
          <a
            href="#projects"
            className="text-gray-400 hover:text-gray-100 transition-colors duration-200"
          >
            Проекты
          </a>
          <a
            href="#contacts"
            className="text-gray-400 hover:text-gray-100 transition-colors duration-200"
          >
            Контакты
          </a>
        </nav>

        {/* Социальные сети */}
        <div className="flex items-center space-x-4">
          <a
            href="tel:+1234567890"
            className="inline-flex pr-4 text-gray-400 hover:text-gray-100 transition-colors duration-200"
          >
            {/* {" "}
            <FaPhoneVolume className="h-6 w-4 mr-2" /> */}
            Позвонить
          </a>
          <a
            href="https://vk.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-100 transition-colors duration-200"
          >
            <FaVk className="h-6 w-4" />
          </a>
          <a
            href="https://t.me"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-100 transition-colors duration-200"
          >
            <FaTelegramPlane className="h-6 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
