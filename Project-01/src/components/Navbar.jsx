import logo from "../assets/logo.png"
import { navItems } from "../constans"
import { Link } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Navbar() {
    const[mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

    function toggleNavbar() {
        setMobileDrawerOpen(!mobileDrawerOpen);
    }

    return (
        <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80">
            <div className="container px-4 mx-auto relative lg:text-sm">
                <div className="flex justify-between items-center">
                    <div className="flex items-center flex-shrink-0">
                        <img className="h-10 w-10 mr-2" src={logo} alt="logo" />
                        <span className="text-xl tracking-tight">VirtualR</span>
                    </div>

                    <ul className="hidden lg:flex ml-14 space-x-12">
                        {
                            navItems.map((item, index) => (
                                <li key={index}>
                                    <a href={item.href} className="text-white hover:text-orange-500">{item.label}</a>
                                </li>
                            ))
                        }
                    </ul>

                    <div className="hidden lg:flex items-center justify-center space-x-12">
                        <Link to={"/signin"} className="py-2 px-3 border rounded-md">
                            Sign In
                        </Link>

                        <Link to={"/create-account"} className="bg-gradient-to-r from-orange-500 to-orange-800 px-2 py-3 border rounded-md">
                            Create an Account
                        </Link>
                    </div>
                    
                    <div className="lg:hidden md:flex flex-col justify-end">
                        <button onClick={toggleNavbar}>
                            { mobileDrawerOpen ? <X />  : <Menu /> }
                        </button>
                    </div>
                </div>
                {
                    mobileDrawerOpen && (
                        <div className="lg:hidden fixed right-0 z-20 bg-neutral-900 flex flex-col items-center justify-center w-full p-12">
                            <ul>
                                {
                                    navItems.map((item, index) => (
                                        <li key={index} className="py-4">
                                            <Link to={item.href}>{item.label}</Link>
                                        </li>
                                    ))
                                }
                            </ul>
                            <div className="flex space-x-6">
                                <Link to={"/signin"} className="py-2 px-3 border rounded-md">
                                    Sign In
                                </Link>

                                <Link to={"/create-account"} className="bg-gradient-to-r from-orange-500 to-orange-800 px-2 py-3 border rounded-md">
                                    Create an Account
                                </Link>
                            </div>
                        </div>
                    )
                }
            </div>
        </nav>
    )
}