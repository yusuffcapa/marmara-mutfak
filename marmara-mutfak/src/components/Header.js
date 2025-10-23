import React from "react";
import { FaCartShopping } from "react-icons/fa6";
import styles from "./Header.module.css";
import { NavLink } from "react-router-dom";

function Header({ totalItems }) {
  return (
    <div className={styles.container}>
      <div className={styles.logo}>
        <NavLink to="/">
          <img src="/images/logo.png" alt="" />
        </NavLink>
      </div>
      <NavLink to="/Shopping">
        <FaCartShopping className={styles.icons} />
        {totalItems >= 1 ? <p>{totalItems}</p> : ""}
      </NavLink>
    </div>
  );
}

export default Header;
