import React, { useEffect, useState } from "react";
import axios from "axios";

const Slideshow = () => {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [error, setError] = useState(null);

  // Загрузка изображений из Strapi
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1337/api/slideshows?populate=images"
        );
        if (response.data && response.data.data) {
          const imageUrls = response.data.data[0].images.map(
            (image) => `http://localhost:1337${image.url}`
          );
          setImages(imageUrls);
          console.log("Images loaded:", imageUrls); // Логируем данные
        } else {
          setError("No images found");
        }
      } catch (error) {
        setError(error.message);
        console.error("Error fetching images:", error); // Логируем ошибку
      }
    };

    fetchImages();
  }, []);

  // Переключение на следующий слайд
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  // Переключение на предыдущий слайд
  const prevSlide = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  // Автоматическое переключение слайдов
  useEffect(() => {
    if (images.length === 0) return; // Если изображений нет, не запускаем интервал

    const interval = setInterval(nextSlide, 5000); // Меняем слайд каждые 5 секунд
    return () => clearInterval(interval);
  }, [currentIndex, images.length]);

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (images.length === 0) {
    return <div>No images available</div>;
  }

  return (
    <div className="relative w-full h-[450px] overflow-hidden rounded-lg z-1">
      {/* Кнопка "Назад" */}
      <button
        className="absolute w-12 right-2 bottom-2 -translate-x-full  bg-tomato bg-opacity-90 text-white p-2 cursor-pointer border-r rounded-l-full text-sm z-10 hover:bg-opacity-100 transition-all"
        onClick={prevSlide}
      >
        ‹
      </button>

      {/* Изображение слайда */}
      <img
        src={images[currentIndex]}
        alt={`Slide ${currentIndex}`}
        className="w-full h-full object-cover rounded-lg"
      />

      {/* Кнопка "Вперед" */}
      <button
        className="absolute right-2 bottom-2  bg-tomato bg-opacity-90 text-white p-2 cursor-pointer rounded-r-full w-12 text-sm z-10 hover:bg-opacity-100 transition-all"
        onClick={nextSlide}
      >
        ›
      </button>
    </div>
  );
};

export default Slideshow;
