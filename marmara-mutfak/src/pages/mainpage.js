import React, { useEffect, useState } from "react";
import Header from "../components/Header.js";
import Footer from "../components/Footer.js";
import styles from "./mainpage.module.css";
import { NavLink } from "react-router-dom";
import { HashLink as Link } from "react-router-hash-link";
import { FaPhone, FaEnvelope, FaMessage } from "react-icons/fa6";
import toast, { Toaster } from "react-hot-toast";

function MainPage({
  setDailyId,
  setMenuId,
  setPatisserieId,
  allDailyItems,
  allMenuItems,
  allPatisserieItems,
  totalItems,
}) {
  const url = "http://localhost:3001/";
  const [dailyMenu, setDailyMenu] = useState([]);
  const [menus, setMenus] = useState([]);
  const [patisserie, setPatisserie] = useState([]);
  const [selectedMenuCategory, setSelectedMenuCategory] = useState("breakfast");
  const [selectedPatisserieCategory, setSelectedPatisserieCategory] =
    useState("pasta");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(url + "daily-menu")
      .then((res) => res.json())
      .then((result) => setDailyMenu(result));
  }, [url]);

  useEffect(() => {
    fetch(url + "menu")
      .then((res) => res.json())
      .then((result) => setMenus(result));
  }, [url]);

  useEffect(() => {
    fetch(url + "patisserie")
      .then((res) => res.json())
      .then((result) => setPatisserie(result));
  }, [url]);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);

        const response = await fetch(url + "menu");
        if (!response.ok) {
          throw new Error("Veri alınırken hata oluştu!");
        }

        const result = await response.json();
        setMenus(result.filter((item) => item.type === selectedMenuCategory));
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [selectedMenuCategory]);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(url + "patisserie");
        if (!response.ok) {
          throw new Error("Veri alınırken hata oluştu!");
        }

        const result = await response.json();
        setPatisserie(
          result.filter((item) => item.type === selectedPatisserieCategory)
        );
      } catch (error) {
        setError(error.message);
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [selectedPatisserieCategory]);

  const handleDailyAddToShop = (id) => {
    if (allDailyItems.some((item) => item.id === id)) {
      toast.error("Bu ürün zaten sepetinizde!");
      return;
    }
    setDailyId(id);
    toast.success("Ürün Sepetinize Eklendi");
  };

  const handleMenuAddToShop = (id) => {
    if (allMenuItems.some((item) => item.id === id)) {
      toast.error("Bu ürün zaten sepetinizde!");
      return;
    }
    setMenuId(id);
    toast.success("Ürün Sepetinize Eklendi");
  };

  const handlePatisserieAddToShop = (id) => {
    if (allPatisserieItems.some((item) => item.id === id)) {
      toast.error("Bu ürün zaten sepetinizde!");
      return;
    }
    setPatisserieId(id);
    toast.success("Ürün Sepetinize Eklendi");
  };

  return (
    <div className={styles.container}>
      <Header totalItems={totalItems} />
      <Toaster />
      <div>
        <div className={styles.main}>
          <div className={styles.mainitem}>
            <h1>Marmara Mutfağa Hoşgeldiniz!</h1>
            <Link to="/#menuTitle">SİPARİŞ VER</Link>
          </div>
          <img src="./images/mainpage-image.jpg" alt="" />
        </div>
        <div className={styles.listContainer}>
          <div id="menuTitle" className={styles.titles}>
            <h2>GÜNÜN MENÜSÜ</h2>
            <p>28.01.2025 SALI</p>
          </div>
          <div id="cards" className={styles.cards}>
            {dailyMenu &&
              dailyMenu.map((item, index) => {
                return (
                  <div key={item.id} className={styles.listCard}>
                    <img src={`images/${item.img}`} alt="" />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className={styles.listCardShop}>
                      <p>{item.price} TL</p>
                      <NavLink onClick={() => handleDailyAddToShop(item.id)}>
                        SEPETE EKLE
                      </NavLink>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
        <div className={styles.menuContainer}>
          <div className={styles.titles}>
            <h2>MENÜMÜZ</h2>
          </div>
          <div className={styles.menuButtons}>
            <NavLink
              onClick={() => setSelectedMenuCategory("breakfast")}
              className={
                selectedMenuCategory === "breakfast" ? styles.active : ""
              }
            >
              Kahvaltı
            </NavLink>

            <NavLink
              onClick={() => setSelectedMenuCategory("salad")}
              className={selectedMenuCategory === "salad" ? styles.active : ""}
            >
              Salata
            </NavLink>

            <NavLink
              onClick={() => setSelectedMenuCategory("makarna")}
              className={
                selectedMenuCategory === "makarna" ? styles.active : ""
              }
            >
              Makarna-Unlu
            </NavLink>

            <NavLink
              onClick={() => setSelectedMenuCategory("meat")}
              className={selectedMenuCategory === "meat" ? styles.active : ""}
            >
              Izgara
            </NavLink>

            <NavLink
              onClick={() => setSelectedMenuCategory("burger")}
              className={selectedMenuCategory === "burger" ? styles.active : ""}
            >
              Burger & Çıtırlar
            </NavLink>

            <NavLink
              onClick={() => setSelectedMenuCategory("dessert")}
              className={
                selectedMenuCategory === "dessert" ? styles.active : ""
              }
            >
              Tatlılar
            </NavLink>
          </div>
          <div className={styles.menuCardList}>
            {menus &&
              menus.map((item, index) => {
                return (
                  <>
                    <div key={item.id} className={styles.menuCard}>
                      <div className={styles.menuCardImage}>
                        <img src={`./images/${item.img}`} alt="" />
                      </div>
                      <div className={styles.menuCardBody}>
                        <div className={styles.menuCardTitle}>
                          <h3>{item.title}</h3>
                          <p>{item.price}TL</p>
                        </div>
                        <div className={styles.menuCardContent}>
                          <p>{item.description}</p>
                          <NavLink onClick={() => handleMenuAddToShop(item.id)}>
                            SEPETE EKLE
                          </NavLink>
                        </div>
                      </div>
                    </div>
                    <div className={styles.line} />
                  </>
                );
              })}
          </div>
        </div>
        <div className={styles.listContainer}>
          <div id="menuTitle" className={styles.titles}>
            <h2>PASTANE</h2>
          </div>
          <div className={styles.patisserieMenuButtons}>
            <NavLink
              onClick={() => setSelectedPatisserieCategory("pasta")}
              className={
                selectedPatisserieCategory === "pasta"
                  ? styles.activePatisserie
                  : ""
              }
            >
              Pastalar
            </NavLink>

            <NavLink
              onClick={() => setSelectedPatisserieCategory("sweet-cookies")}
              className={
                selectedPatisserieCategory === "sweet-cookies"
                  ? styles.activePatisserie
                  : ""
              }
            >
              Tatlı Kurabiyeler
            </NavLink>

            <NavLink
              onClick={() => setSelectedPatisserieCategory("salty-cookies")}
              className={
                selectedPatisserieCategory === "salty-cookies"
                  ? styles.activePatisserie
                  : ""
              }
            >
              Tuzlu Kurabiyeler
            </NavLink>
          </div>
          <div id="cards" className={styles.cards}>
            {patisserie &&
              patisserie.map((item, index) => {
                return (
                  <div key={index} className={styles.listCard}>
                    <img src={`./images/${item.img}`} alt="" />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className={styles.listCardShop}>
                      <p>{item.price} TL</p>
                      <NavLink
                        onClick={() => handlePatisserieAddToShop(item.id)}
                      >
                        SEPETE EKLE
                      </NavLink>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
        <div className={styles.aboutContainer}>
          <div className={styles.titles}>
            <h2>HAKKIMIZDA</h2>
          </div>
          <div className={styles.about}>
            <h3>Biz Kimiz?</h3>
            <p>
              TAMA MUTFAK, 1979 yılından buyana toplu yemek üretimi,
              restoran-kafeterya işletmeciliği ve özel ikram hizmetleri veren,
              sektörün butik firmasıdır. Güvenli/güvenilir ve lezzetli
              yemekleri; sürdürülebilir kalite, sürdürülebilir teslimat ve
              sürdürülebilir fiyat prensiplerine uygun olarak üretmek için
              düşünüyor, planlıyor, projelendiriyor ve çalışıyoruz. Normlara
              uygun ve iyi planlanmış mimarimiz, teknolojik altyapımız, kaliteli
              malzeme, mesleki bilgi ve becerileri gelişmiş eğitimli
              personelimiz ile her zaman doğru sonuçları alıyoruz. Yaptığımız
              tüm bu çalışmaları da İşyeri Açma Çalıştırma Ruhsatı, Gıda Kayıt
              Belgesi, ISO 9001 (Toplam Kalite), ISO 22000 (Gıda Güvenliği), ISO
              14001 (Çevre Yönetimi), OHSAS 18001 (İSG) Kalite Belgeleri ile
              tescil ettirdik. İstanbul İkitelli’deki merkez mutfağımız ve
              MUTFAK restoran konseptimiz ve yerinde üretim projelerimizle her
              gün 3.500 misafirimizi toplu yemek, kafeterya, alakart restoran
              hizmetlerimiz ile ağırlıyoruz.{" "}
            </p>
          </div>
          <div className={styles.about}>
            <h3>Catering & Event Hizmetleri</h3>
            <p>
              Hayatımız, yaşam şeklimiz, beğenilerimiz gün geçtikçe değişiyor,
              biz değişiyoruz. Ancak değişmeyen tek birşey var... Sevdiklerimize
              verdiğimiz değer. Bu değer kimi zaman tatlı bir söz, kimi zaman
              küçük bir hediye, ama çoğu zaman birbirinden lezzetli yemeklerle
              donatılmış sofralar. Doğumgünleri, aile toplantıları ya da
              yıldönümleri... Hatta bazen kaybettiklerimizin anısına sunduğumuz
              ikramlar... En mutlu günlerinizde ya da hüzünlü anlarınızda, ilk
              heyecanlarınızda ya da bu heyecanların her yıl daha da arttığı
              yıldönümlerinizde; sofralarınıza lezzet, masanıza renk katmak için
              yanınızdayız. Zamanınızı kendinize ve en sevdiklerinize ayırın,
              bırakın sofranızı biz kuralım. 35 yıllık bilgi birikimimiz, her
              geçen gün yeni lezzetlerle artan reçetelerimiz, modern mutfağımız
              ve şimdiye dek gerçekleştirdiğimiz 100'lerce başarılı
              organizasyonun tecrübesi ile sizlere unutulmayacak anlar yaşatmak
              için buradayız. Bünyemizde bulunan catering şirketimiz D'OR EVENT,
              10 kişiden 100 kişiye, tüm organizasyonlarınız için emrinize
              amade.
            </p>
            <h3>Neler Yapıyoruz</h3>
            <p>
              Düğün, Nişan, Kına Gecesi, Gelin Hamamı, Bekarlığa Veda Gecesi
              Babyshower, Doğumgünü, Dişbuğdayı, Vaftiz, Hastahane Odası
              İkramları İş Yemekleri, Coffee-Break, Kokteyl, Toplantı İftar
              Yemekleri, Sünnet, Mevlüt Yemekleri Özel Ev Davetleri, Yılbaşı
              Yemekleri
            </p>
          </div>
        </div>
        <div className={styles.contactContainer}>
          <div className={styles.titles}>
            <h2>İLETİŞİM</h2>
          </div>
          <div className={styles.contact}>
            <form method="POST">
              <div className={styles.formItem}>
                <label>Ad Soyad:</label>
                <input type="text" required />
              </div>
              <div className={styles.formItem}>
                <label>Telefon:</label>
                <input type="text" required />
              </div>
              <div className={styles.formItem}>
                <label>E posta:</label>
                <input type="text" required />
              </div>
              <div className={styles.formItem}>
                <label>Açıklama:</label>
                <textarea type="text" required />
              </div>
              <NavLink>Gönder</NavLink>
            </form>
            <div className={styles.contactBody}>
              <div className={styles.contactItem}>
                <FaMessage className={styles.icons} />
                <p>
                  Her türlü şikayet, öneri ve isteğiniz için bizimle iletişime
                  geçebilirsiniz.
                </p>
              </div>
              <div className={styles.contactItem}>
                <FaEnvelope />
                <p>bcalik@tamamutfak.com.tr</p>
              </div>
              <div className={styles.contactItem}>
                <FaPhone />
                <p>0212 494 44 04</p>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d376.04474039659317!2d28.79465045830944!3d41.06116827280681!3m2!1i1024!2i768!4f13.1!5e0!3m2!1str!2sus!4v1738071216198!5m2!1str!2sus"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default MainPage;
