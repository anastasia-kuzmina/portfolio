import type { Ref } from "react";
import styles from "./GradientBulb.module.css";

export function GradientBulb({ motionRef }: { motionRef?: Ref<HTMLDivElement> }) {
  return (
    <div aria-hidden="true" className={styles.viewport}>
      <div ref={motionRef} data-bulb-motion className={styles.layer}>
        <div data-bulb-bloom className={styles.layer}>
          <div data-bulb-orbit className={`${styles.layer} ${styles.pair}`}>
            <picture className={`${styles.light} ${styles.orange}`}>
              <source
                media="(min-width: 744px)"
                srcSet="/images/homepage/gradient-bulb-desktop-orange.svg"
              />
              <img src="/images/homepage/gradient-bulb-mobile-orange.svg" alt="" />
            </picture>
            <picture className={`${styles.light} ${styles.pink}`}>
              <source
                media="(min-width: 744px)"
                srcSet="/images/homepage/gradient-bulb-desktop-pink.svg"
              />
              <img src="/images/homepage/gradient-bulb-mobile-pink.svg" alt="" />
            </picture>
          </div>
        </div>
      </div>
    </div>
  );
}
