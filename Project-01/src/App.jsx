import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import FeatureSection from "./components/FeatureSection"
import Footer from "./components/Footer"
import HeroSection from "./components/HeroSection"
import Navbar from "./components/Navbar"
import Price from "./components/Price"
import Testimonials from "./components/Testiminials"
import WorkFlow from "./components/Workflow"
import SignIn from "./components/Auth-page/SignIn"
import CreateAccount from "./components/Auth-page/Create_An_Account"
import ForgetPassword from "./components/Auth-page/ForgetPassword"


function AppWrapper() {
  const location = useLocation();

  // Define routes where navbar and footer should be hidden
  const hideLayoutPaths = ["/signin", "/create-account", "/forget-password"];
  const hidelayout = hideLayoutPaths.includes(location.pathname);

  return (
    <div>
      {/* Show Navbar only when not on auth pages */}
      {!hidelayout && <Navbar />}

      <Routes>
        <Route
          path="/"
          element={
              <div className="max-w-7xl mx-auto p-20 px-6">
                <HeroSection />
                <FeatureSection />
                <WorkFlow />
                <Price />
                <Testimonials />
                <Footer />
              </div>
          }  
        />

        <Route path="/signin" element={<SignIn />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
      </Routes>
    </div>
  )
}

function App() {


  return (
    <div>
      <AppWrapper />  
    </div>
  )
}

export default App
