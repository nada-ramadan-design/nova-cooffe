import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Menu from "./components/Menu.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Contact from "./components/Contact.jsx";
import Cart from "./components/Cart.jsx";
import BookingModal from "./components/BookingModal.jsx";

export default function App() {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("nova-cart") || "[]"));
  const [cartOpen, setCartOpen] = useState(false);
  const [booking, setBooking] = useState(false);

  useEffect(() => localStorage.setItem("nova-cart", JSON.stringify(cart)), [cart]);

  const addToCart = item => {
    setCart(prev => {
      const found = prev.find(x => x.id === item.id);
      return found ? prev.map(x => x.id === item.id ? {...x, qty:x.qty+1} : x) : [...prev, {...item, qty:1}];
    });
    setCartOpen(true);
  };

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const checkout = () => {
    alert("تم تجهيز طلبك بنجاح! هذه نسخة Front-End تجريبية.");
    setCart([]);
    setCartOpen(false);
  };

  return <>
    <Navbar cartCount={cart.reduce((s,x)=>s+x.qty,0)} onCart={()=>setCartOpen(true)} onScroll={scrollTo}/>
    <main>
      <Hero onMenu={()=>scrollTo("menu")} onBook={()=>setBooking(true)}/>
      <Menu addToCart={addToCart}/>
      <About/>
      <Services/>
      <Contact onBook={()=>setBooking(true)}/>
    </main>
    <footer className="footer"><div className="container d-flex justify-content-between align-items-center flex-wrap gap-3"><div><b>NOVA CAFE</b><p>قهوتك... لحظتك... مزاجك.</p></div><div className="socials"><a href="#"><i className="bi bi-facebook"></i></a><a href="#"><i className="bi bi-instagram"></i></a><a href="#"><i className="bi bi-whatsapp"></i></a></div><small>© 2026 Nova Cafe — Front-End Project</small></div></footer>
    <Cart cart={cart} setCart={setCart} open={cartOpen} close={()=>setCartOpen(false)} onCheckout={checkout}/>
    {cartOpen && <div className="drawer-overlay" onClick={()=>setCartOpen(false)}></div>}
    <BookingModal show={booking} close={()=>setBooking(false)}/>
  </>;
}