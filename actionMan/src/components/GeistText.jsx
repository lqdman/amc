import React, { useEffect, useRef, useState } from "react";

const GeistText = ({ 
  text = ["Хип", "Хоп", "Kids"], 
  textColor = "text-tomato",
  subtext = [""],
  subtextClass = "text-mint"
}) => {
  const textRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const spans = textRef.current?.querySelectorAll("span");
    if (!spans) return;

    const numLetters = spans.length;
    spans.forEach((span, i) => {
      const mappedIndex = i - Math.floor(numLetters / 2);
      span.style.animationDelay = `${mappedIndex * 0.55}s`;
    });
  }, [text]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 700);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const wordsArray = Array.isArray(text) ? text : text.split(' ');
  const subtextArray = Array.isArray(subtext) ? subtext : [subtext];

  return (
    <div className={`${isScrolled ? "" : "containerT"} min-h-[400px] md:min-h-[630px]`}>
      <div aria-label={wordsArray.join(' ')} ref={textRef}>
        {wordsArray.map((word, wordIndex) => (
          <div key={wordIndex} className={textColor}>
            {Array.from(word).map((char, charIndex) => (
              <span className="uppercase" key={`${wordIndex}-${charIndex}`} aria-hidden="true">
                {char}
              </span>
            ))}
          </div>
        ))}
      </div>
      {subtextArray.length > 0 && (
        <div className={` ${subtextClass}`}>
          {subtextArray.map((line, index) => (
            <p key={index} className="  text-xl leading-6 " >
              {line}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

export default GeistText;