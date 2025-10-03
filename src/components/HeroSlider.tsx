"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import styles from "@/styles/HeroSlider.module.css";

export default function HeroSlider() {
  return (
    <div className={styles.heroWrapper}>
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        speed={1000}
        className={styles.swiperContainer} // ✅ attach custom style
      >
          {/* Slide 1 */}
        <SwiperSlide>
          <div className={styles.slide}>
            <img src="/images/wallpaper.jpg" alt="Spring Collection" />
            <div className={styles.overlay}></div>
            <div className={styles.content}>
              <span className={styles.tagline}>✨ New Arrivals</span>
              <h2>Spring Collection 2025</h2>
              <p>
                Discover handcrafted wooden art pieces to bring warmth and
                elegance to your home.
              </p>
              <div className={styles.buttons}>
                <button className={styles.shopBtn}>Shop Now</button>
                <button className={styles.secondaryBtn}>Explore More</button>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className={styles.slide}>
            <img src="/images/wallpaper1.jpg" alt="Modern Wooden Art" />
            <div className={styles.overlay}></div>
            <div className={styles.content}>
              <span className={styles.tagline}>🌿 Eco-Friendly</span>
              <h2>Modern Wooden Art</h2>
              <p>
                Unique styles crafted with precision to match your modern
                interiors beautifully.
              </p>
              <div className={styles.buttons}>
                <button className={styles.shopBtn}>Shop Collection</button>
                <button className={styles.secondaryBtn}>Learn More</button>
              </div>
            </div>
          </div>
        </SwiperSlide>

   
        {/* Slide 3 */}
        <SwiperSlide>
          <div className={styles.slide}>
            <img src="/images/wallpaper2.jpg" alt="Wall Decor" />
            <div className={styles.overlay}></div>
            <div className={styles.content}>
              <span className={styles.tagline}>🏡 Home Elegance</span>
              <h2>Wall Decor & Handicrafts</h2>
              <p>
                Discover timeless wall art & handicrafts that add charm to every
                corner of your space.
              </p>
              <div className={styles.buttons}>
                <button className={styles.shopBtn}>Discover Now</button>
                <button className={styles.secondaryBtn}>Browse All</button>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
