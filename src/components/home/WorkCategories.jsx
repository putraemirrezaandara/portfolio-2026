import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper';
import { WORK_CATEGORIES } from '../../data/site.js';
import SmartLink from '../SmartLink.jsx';

const swiperOptions = {
  modules: [Navigation, Pagination],
  slidesPerView: 'auto',
  spaceBetween: 80,
  loop: true,
  loopedSlides: WORK_CATEGORIES.length,
  touchRatio: 0.2,
  speed: 1500,
  grabCursor: true,
  pagination: { el: '.work-crev .swiper-pagination', type: 'progressbar' },
  navigation: {
    nextEl: '.work-crev .swiper-button-next',
    prevEl: '.work-crev .swiper-button-prev',
  },
};

export default function WorkCategories() {
  return (
    <section id="work" className="work-crev section-padding">
      <div className="container position-re pb-80">
        <div className="sec-head mb-80" data-reveal>
          <div className="d-flex align-items-center">
            <div>
              <span className="sub-title main-color mb-5">Portfolio</span>
              <h3 className="fw-600 fz-50 text-u">
                Selected <span className="fw-200">Work.</span>
              </h3>
            </div>
            <div className="ml-auto">
              <div className="swiper-arrow-control">
                <div className="swiper-button-prev" role="button" aria-label="Previous">
                  <span className="ti-arrow-left" />
                </div>
                <div className="swiper-button-next" role="button" aria-label="Next">
                  <span className="ti-arrow-right" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="work-swiper out-right" data-reveal>
          <Swiper {...swiperOptions}>
            {WORK_CATEGORIES.map((item) => (
              <SwiperSlide key={item.title}>
                <div className="item d-flex align-items-center">
                  <div className="cont">
                    <h6 className="sub-title main-color mb-15">{item.label}</h6>
                    <h2>
                      {item.title} <br /> {item.subTitle}
                    </h2>
                    <SmartLink link={item.link} className="butn-crev d-flex align-items-center mt-30">
                      <span className="hover-this">
                        <span className="circle hover-anim">
                          <i className="ti-arrow-top-right" />
                        </span>
                      </span>
                      <span className="text">View Work</span>
                    </SmartLink>
                  </div>
                  <div className="img">
                    <img src={item.img} alt={`${item.title} ${item.subTitle}`} className="radius-15" decoding="async" />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="swiper-pagination" />
        </div>
      </div>
    </section>
  );
}
