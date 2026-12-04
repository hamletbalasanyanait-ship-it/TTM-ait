<<<<<<< HEAD
import { Routes, Route, useLocation } from "react-router-dom";

import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

// Components
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
=======
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";


import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
>>>>>>> 9a87d26102d31151ea2806ba4ec89996f268916e


import Home from "./pages/Home";
import Mobile from "./pages/Mobile";
import Internet from "./pages/Internet";
import Login from "./pages/Login";
import GeForce from "./pages/GeForce";
import ForPhone from "./pages/Forphone";
import ForHome from "./pages/Forhome";
import TVCombo from "./pages/TVCombo";
import TVCosmo from "./pages/TVCosmo";
import TeamTV from "./pages/TeamTV";
<<<<<<< HEAD
import Bonus from "./pages/bonus";
=======
import FixedPhone from "./pages/FixedPhone";
import Business from "./pages/Business";
import Conect from "./pages/Conect";
import EShop from "./pages/E-shop";
import Roming from "./pages/Roming";
import Faq from "./pages/Faq";
import Koreez from "./pages/Koreez";
import MobiBattle from "./pages/MobiBattle";
import SmsInfo from "./pages/SmsInfo";
import Roaming from "./pages/Roaming";
import Entertainment from "./pages/Entertainment";
import EntertainmentService from "./pages/EntertainmentService";
>>>>>>> 9a87d26102d31151ea2806ba4ec89996f268916e

const Soon = ({ title }) => (
  <h1 style={{ textAlign: "center" }}>{title}</h1>
);

export default function App() {
  const { pathname } = useLocation();

  const isLogin = pathname === "/account" || pathname === "/login";

  return (
    <div className="app">
      {!isLogin && <Header />}

      <main className="app__main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/business" element={<Soon title="Business" />} />
          <Route path="/eshop" element={<Soon title="E-Shop" />} />

          {/* Main pages */}
          <Route path="/business" element={<Business />} />
          <Route path="/conect" element={<Conect />} />
          <Route path="/eshop" element={<EShop />} />

          {/* Tariffs */}
          <Route path="/tariffs" element={<Mobile />} />
          <Route path="/tariffs/mobile" element={<Mobile />} />
          <Route path="/tariffs/kosmo" element={<TVCosmo />} />
          <Route path="/tariffs/combo" element={<TVCombo />} />
          <Route path="/tariffs/fixed" element={<FixedPhone />} />

          {/* Internet */}
          <Route path="/internet" element={<Internet />} />
          <Route path="/internet/smartphone" element={<ForPhone />} />
          <Route path="/internet/home-kosmo" element={<ForHome />} />
          <Route path="/internet/home-combo" element={<TVCombo />} />

          {/* Services */}
          <Route path="/services" element={<Soon title="Services" />} />
          <Route
            path="/services/payment"
            element={<Soon title="Վճարում և համալրում" />}
          />
          <Route path="/services/entertainment" element={<Entertainment />} />
          <Route
            path="/services/security"
            element={<Soon title="Զանգեր և անվտանգություն" />}
          />
          <Route path="/services/fixed" element={<FixedPhone />} />
          <Route path="/services/teamtv" element={<TeamTV />} />
          <Route path="/services/koreez" element={<Koreez />} />

          {/* Other pages */}
          <Route path="/for-phone" element={<ForPhone />} />
          <Route path="/for-home" element={<ForHome />} />
          <Route path="/tv-combo" element={<TVCombo />} />
          <Route path="/tvcombo" element={<TVCombo />} />
          <Route path="/teamtv" element={<TeamTV />} />
          <Route path="/mobile" element={<Mobile />} />
          <Route path="/offers/geforce" element={<GeForce />} />
          <Route path="/offers/koreez" element={<Koreez />} />
          <Route path="/5g" element={<Soon title="Team 5G" />} />
          <Route path="/tvcosmo" element={<TVCosmo />} />
          <Route path="/roming" element={<Roming />} />

<<<<<<< HEAD
          {/* Bonus */}
          <Route path="/offers/bonus" element={<Bonus />} />
          <Route path="/bonus" element={<Bonus />} />
=======
          {/* Ռոումինգ (full page rebuilt from the original site) */}
          <Route path="/roaming" element={<Roaming />} />
          <Route path="/roaming/roaming" element={<Roaming />} />

          {/* SMS-ինֆո */}
          <Route path="/sms-info" element={<SmsInfo />} />
          <Route path="/business/sms-info" element={<SmsInfo />} />

          {/* Զվարճանք */}
          <Route path="/entertainment" element={<Entertainment />} />
          <Route path="/entertainment/:slug" element={<EntertainmentService />} />
          <Route path="/entertainment/:slug/:id" element={<EntertainmentService />} />
          <Route path="/koreez" element={<Koreez />} />

          {/* MobiBattle */}
          <Route path="/mobibattle" element={<MobiBattle />} />
          <Route path="/offers/mobibattle" element={<MobiBattle />} />

          {/* FAQ */}
          <Route path="/faq" element={<Faq />} />
          <Route path="/faq/:id" element={<Faq />} />
          <Route path="/help/faq" element={<Faq />} />
          <Route path="/help/faq/:id" element={<Faq />} />
          <Route path="/help" element={<Faq />} />
>>>>>>> 9a87d26102d31151ea2806ba4ec89996f268916e

          {/* Login */}
          <Route path="/account" element={<Login />} />
          <Route path="/login" element={<Login />} />

          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {!isLogin && <Footer />}
    </div>
  );
}
