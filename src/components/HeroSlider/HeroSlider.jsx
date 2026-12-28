
import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import styles from "./HeroSlider.module.css";

// Import images from src/assets
import chefImage from "../../assets/chef.png";
import diningAppImage from "../../assets/dining-app.png";

function HeroSlider() {
  return (
    <section className={styles.heroSection}>

      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
      >

        {/* First Slide */}
        <SwiperSlide>
          <div className={styles.slide}>

            <div className={styles.content}>
              <h1>Table Reservation</h1>

              <p>
                Discover the best restaurants and reserve
                your favourite table.
              </p>

              <a href="#locations" className={styles.button}>
                Book a Table
              </a>
            </div>

            <div className={styles.image}>
              <img
                src={chefImage}
                alt="Restaurant chef"
              />
            </div>

          </div>
        </SwiperSlide>

        {/* Second Slide */}
        <SwiperSlide>
          <div className={`${styles.slide} ${styles.secondSlide}`}>

            <div className={styles.content}>
              <h1>Discover Great Food</h1>

              <p>
                Explore restaurants and enjoy amazing
                dining experiences.
              </p>

              <a href="#locations" className={styles.button}>
                Find Restaurants
              </a>
            </div>

            <div className={styles.image}>
              <img
                src={diningAppImage}
                alt="Restaurant booking app"
              />
            </div>

          </div>
        </SwiperSlide>

      </Swiper>

    </section>
  );
}

export default HeroSlider;
