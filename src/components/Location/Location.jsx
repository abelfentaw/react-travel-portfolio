import React from "react";
import map from "../../assets/map.jpg";

const Location = () => {
  return (
    <div>
      <div>
        <div className="p-1">
          <h1
            className="inline-block border-l-8
                border-cyan-600/50 pl-2 mb-6
                 text-xl font-bold sm:text-3xl"
          >
            Location To Visit
          </h1>
          <div className="rounded-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d252230.23046702318!2d38.7781448!3d8.963176849999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab402d%3A0x8467b6b037a24d49!2sAddis%20Ababa!5e0!3m2!1sen!2set!4v1766569037329!5m2!1sen!2set"
              width="100%"
              height="450"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Location;
