
import React from "react";
import styles from "./DaySelector.module.css";

function SliderButtons({ onPrevious, onNext }) {
  return (
    <div className={styles.sliderButtons}>
      <button
        type="button"
        onClick={onPrevious}
        aria-label="Previous dates"
      >
        &#8249;
      </button>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next dates"
      >
        &#8250;
      </button>
    </div>
  );
}

export default SliderButtons;
