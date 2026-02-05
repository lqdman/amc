import React from "react";
import { FaPhone, FaTelegram, FaWhatsapp } from "react-icons/fa";

const ContactCard = () => {
  const phoneNumber = "+79510623997";
  const displayPhone = "+7 951 062 39 97";
  const telegramUsername = "MaxKaplich";

  return (
    <div className="w-full h-full flex items-center justify-center text-tomato">
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="flex justify-evenly p-7 items-center gap-2 w-full text-center h-full">
          <ul className="contact-icon h-full grow rounded-2xl flex items-center group">
            <li className="text-sm font-bold  text-start flex flex-col gap-5 text-mint  uppercase">
              <div 
                className="w-16 h-16 rounded-full bg-mint/90 block bg-[url('/maks-bgnes.png')] bg-cover bg-center"
              ></div>
              <span>Макс Каплич</span>
            </li>
            
            <li className="flex gap-4 justify-center items-end w-full">
              {/* Telegram */}
              <div className="flex flex-col items-center gap-5">
                <a 
                  href={`https://t.me/${telegramUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaTelegram className="text-7xl transition-transform duration-300 hover:scale-150" />
                </a>
                <a 
                  href={`https://t.me/${telegramUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-naples"
                >
                  @{telegramUsername}
                </a>
              </div>

              {/* Phone */}
              <div className="flex flex-col items-center gap-5">
                <a href={`tel:${phoneNumber}`}>
                  <FaPhone className="text-7xl rounded-full transition-transform duration-300 hover:scale-150 bg-tomato text-jet" />
                </a>
                <a 
                  href={`tel:${phoneNumber}`}
                  className="text-sm hover:text-naples"
                >
                  {displayPhone}
                </a>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ContactCard;