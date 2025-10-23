import React from "react";
import styles from "./Footer.module.css";
import { NavLink } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaXTwitter, FaMapLocation } from "react-icons/fa6";

function Footer() {
  return (
    <div className={styles.container}>
      <div className={styles.midFooter}>
        <div className={styles.location}>
          <FaMapLocation className={styles.locationIcon} />
          <p>Ikitelli Atatürk Mahallesi, Marmara Sanayi Sitesi, Yönetim Binası 499/C Küçükçekmece/Istanbul</p>
        </div>

        <div>
          <p>Takip Edin</p>
          <div className={styles.medias}>
            <NavLink to="/" target="_blank">
              <FaInstagram />
            </NavLink>
            <NavLink to="/" target="_blank">
              <FaFacebookF />
            </NavLink>
            <NavLink to="/" target="_blank">
              <FaXTwitter />
            </NavLink>
          </div>
        </div>
      </div>

      <div className={styles.bottomFooter}>
        <p>Telif Hakkı © 2025 Tüm hakları saklıdır | Bu web sitesi </p>
        <NavLink target="_blank" to="http://yusufcapa.com/">
          Yusuf ÇAPA tarafından tasarlanıp dizayn edilmiştir.
        </NavLink>
      </div>
    </div>
  );
}

export default Footer;
