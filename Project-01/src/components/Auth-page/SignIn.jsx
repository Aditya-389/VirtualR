import { Link } from "react-router-dom"

export default function SignIn() {
    return (
        <div className="flex  items-center justify-center h-screen bg-gradient-to-r from-zinc-500 to-zinc-900 ">

          
            
            <form className="bg-neutral-800 p-8 rounded-lg w-full max-w-md shadow-md space-y-6">
                
                <h2 className="text-3xl font-semibold text-white text-center">Sign In</h2>

                <div>
                <label className="block text-sm text-gray-300 mb-1">Email</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-2 rounded-md bg-neutral-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    required
                />
                </div>

                <div>
                <label className="block text-sm text-gray-300 mb-1">Password</label>
                <input
                    type="password"
                    placeholder="Enter your password"
                    className="w-full px-4 py-2 rounded-md bg-neutral-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    required
                />
                </div>

                {/* Forget Password Link */}
                <div className="text-right text-sm">
                    <Link to={"/forget-password"} className="text-orange-500 hover:underline">
                        Forget Password?
                    </Link>
                </div>

                <button
                type="submit"
                className="w-full py-2 bg-orange-600 hover:bg-orange-700 rounded-md text-white font-semibold transition duration-300"
                >
                Sign In
                </button>
            </form>
        </div>
    )
}