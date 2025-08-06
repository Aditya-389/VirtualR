


export default function ForgetPassword() {
    return (
         <div className="flex items-center justify-center h-screen bg-gradient-to-r from-zinc-500 to-zinc-900 px-4">
            <form className="bg-neutral-800 p-8 rounded-lg w-full max-w-md shadow-md space-y-6">
                <h2 className="text-3xl font-semibold text-white text-center">Forgot Password</h2>

                <p className="text-sm text-gray-400 text-center">
                Enter your email and we’ll send you a reset link.
                </p>

                <div>
                <label className="block text-sm text-gray-300 mb-1">Email</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-2 rounded-md bg-neutral-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    required
                />
                </div>

                <button
                type="submit"
                className="w-full py-2 bg-orange-600 hover:bg-orange-700 rounded-md text-white font-semibold transition duration-300"
                >
                Send Reset Link
                </button>
            </form>
        </div>
    )
}