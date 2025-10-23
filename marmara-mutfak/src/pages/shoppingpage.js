import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaRegTrashCan, FaPlus, FaMinus } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import styles from "./shoppingpage.module.css";

function Shoppingpage({ setAllDailyItems, setAllMenuItems, setAllPatisserieItems, combinedItems, totalItems }) {
  const handleClearItems = () => {
    setAllDailyItems([]);
    setAllMenuItems([]);
    setAllPatisserieItems([]);
  };

  const handleIncrement = (id, type) => {
    if (type === "daily-menu") {
      setAllDailyItems((prevItems) =>
        prevItems.map((item) => (item.id === id ? { ...item, count: (item.count || 1) + 1 } : item))
      );
    }

    if (type === "menu") {
      setAllMenuItems((prevItems) =>
        prevItems.map((item) => (item.id === id ? { ...item, count: (item.count || 1) + 1 } : item))
      );
    }

    if (type === "patisserie") {
      setAllPatisserieItems((prevItems) =>
        prevItems.map((item) => (item.id === id ? { ...item, count: (item.count || 1) + 1 } : item))
      );
    }
  };

  const handleDecrement = (id, type) => {
    if (type === "daily-menu") {
      setAllDailyItems((prevItems) =>
        prevItems
          .map((item) => {
            if (item.id === id) {
              if (item.count === 1) {
                const confirmDelete = window.confirm("Ürünü silmek istiyor musunuz?");
                if (confirmDelete) {
                  return prevItems.filter((item) => item.id !== id);
                }
              }
              return { ...item, count: item.count - 1 };
            }
            return item;
          })
          .filter(Boolean)
      );
    }

    if (type === "menu") {
      setAllMenuItems((prevItems) =>
        prevItems
          .map((item) => {
            if (item.id === id) {
              if (item.count === 1) {
                const confirmDelete = window.confirm("Ürünü silmek istiyor musunuz?");
                if (confirmDelete) {
                  return prevItems.filter((item) => item.id !== id);
                }
              }
              return { ...item, count: item.count - 1 };
            }
            return item;
          })
          .filter(Boolean)
      );
    }

    if (type === "patisserie") {
      setAllPatisserieItems((prevItems) =>
        prevItems
          .map((item) => {
            if (item.id === id) {
              if (item.count === 1) {
                const confirmDelete = window.confirm("Ürünü silmek istiyor musunuz?");
                if (confirmDelete) {
                  return prevItems.filter((item) => item.id !== id);
                }
              }
              return { ...item, count: item.count - 1 };
            }
            return item;
          })
          .filter(Boolean)
      );
    }
  };

  const handleRemoveItem = (id, type) => {
    const confirmDelete = window.confirm("Bu ürünü sepetinizden silmek istiyor musunuz?");
    if (confirmDelete) {
      if (type === "daily-menu") {
        setAllDailyItems((prevItems) => prevItems.filter((item) => item.id !== id));
      }
      if (type === "menu") {
        setAllMenuItems((prevItems) => prevItems.filter((item) => item.id !== id));
      }
      if (type === "patisserie") {
        setAllMenuItems((prevItems) => prevItems.filter((item) => item.id !== id));
      }
    }
  };

  return (
    <>
      <Header totalItems={totalItems} />
      <div className={styles.titles}>
        <h1>SEPET</h1>
      </div>

      <div className={styles.container}>
        <div className={styles.listContainer}>
          {combinedItems.length > 0 ? (
            combinedItems.map((item) => (
              <>
                <div key={item.uniqueId} className={styles.listItem}>
                  <div className={styles.leftItem}>
                    <img src={`/images/${item.img}`} alt={item.title} />
                    <p>{item.title}</p>
                  </div>
                  <div className={styles.rightItem}>
                    <p>{item.price} TL</p>

                    <div className={styles.quantity}>
                      {item.count > 1 ? (
                        <NavLink onClick={() => handleDecrement(item.id, item.type)}>
                          <FaMinus />
                        </NavLink>
                      ) : (
                        <NavLink onClick={() => handleRemoveItem(item.id, item.type)}>
                          <FaRegTrashCan />
                        </NavLink>
                      )}
                      <input type="number" value={item.count ?? 1} readOnly />

                      {item.count === 10 ? (
                        <NavLink>
                          <FaPlus />
                        </NavLink>
                      ) : (
                        <NavLink onClick={() => handleIncrement(item.id, item.type)}>
                          <FaPlus />
                        </NavLink>
                      )}
                    </div>
                    <NavLink onClick={() => handleRemoveItem(item.id, item.type)}>Sil</NavLink>
                  </div>
                </div>
                <div className={styles.line} />
              </>
            ))
          ) : (
            <div className={styles.listItem}>
              <h2>Sepetiniz BOŞ...</h2>
            </div>
          )}
        </div>
        <div className={styles.paymentContainer}>
          <p>TUTAR</p>
          <h3>{combinedItems.reduce((total, item) => total + item.price * (item.count ?? 1), 0)} TL</h3>

          <NavLink>Ödeme Yap</NavLink>
          <NavLink onClick={handleClearItems}>
            Sepeti Boşalt <FaRegTrashCan />
          </NavLink>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Shoppingpage;
