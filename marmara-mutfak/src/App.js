import React, { useState, useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainPage from "./pages/mainpage.js";
import ShoppingPage from "./pages/shoppingpage.js";
import axios from "axios";

function App() {
  const url = "http://localhost:3001/";
  const [dailyId, setDailyId] = useState("");
  const [menuId, setMenuId] = useState("");
  const [patisserieId, setPatisserieId] = useState("");
  const [dailyMenu, setDailyMenu] = useState([]);
  const [menus, setMenus] = useState([]);
  const [patisserie, setPatisserie] = useState([]);
  const [allDailyItems, setAllDailyItems] = useState([]);
  const [allMenuItems, setAllMenuItems] = useState([]);
  const [allPatisserieItems, setAllPatisserieItems] = useState([]);

  // componentDidMount() {
  //   axios.get(url + "daily-menu")
  //     .then(res => {
  //       const dailyItem = res.data;
  //       this.setState({ dailyItem });
  //     });
  // }

  useEffect(() => {
    fetch(url + "daily-menu")
      .then((res) => res.json())
      .then((result) => setDailyMenu(result));
  }, []);

  useEffect(() => {
    fetch(url + "menu")
      .then((res) => res.json())
      .then((result) => setMenus(result));
  }, []);

  useEffect(() => {
    fetch(url + "patisserie")
      .then((res) => res.json())
      .then((result) => setPatisserie(result));
  }, []);

  useEffect(() => {
    if (dailyId) {
      setAllDailyItems((prevItems) => [...prevItems, ...dailyMenu.filter((item) => item.id == dailyId)]);
    }
  }, [dailyId, dailyMenu]);

  useEffect(() => {
    if (menuId) {
      setAllMenuItems((prevItems) => [...prevItems, ...menus.filter((item) => item.id == menuId)]);
    }
  }, [menuId, menus]);

  useEffect(() => {
    if (patisserieId) {
      setAllPatisserieItems((prevItems) => [...prevItems, ...patisserie.filter((item) => item.id == patisserieId)]);
    }
  }, [patisserieId, patisserie]);

  const combinedItems = [
    ...allDailyItems.map((item) => ({ ...item, type: "daily-menu", uniqueId: `daily-${item.id}` })),
    ...allMenuItems.map((item) => ({ ...item, type: "menu", uniqueId: `menu-${item.id}` })),
    ...allPatisserieItems.map((item) => ({ ...item, type: "patisserie", uniqueId: `patisserie-${item.id}` })),
  ];

  const totalItems = combinedItems.length;

  const routes = createBrowserRouter([
    {
      path: "/",
      element: (
        <MainPage
          setDailyId={setDailyId}
          setMenuId={setMenuId}
          setPatisserieId={setPatisserieId}
          allDailyItems={allDailyItems}
          allMenuItems={allMenuItems}
          allPatisserieItems={allPatisserieItems}
          totalItems={totalItems}
        />
      ),
    },
    {
      path: "/Shopping",
      element: (
        <ShoppingPage
          setAllDailyItems={setAllDailyItems}
          setAllMenuItems={setAllMenuItems}
          setAllPatisserieItems={setAllPatisserieItems}
          combinedItems={combinedItems}
          totalItems={totalItems}
        />
      ),
    },
  ]);

  return <RouterProvider router={routes} />;
}

export default App;
