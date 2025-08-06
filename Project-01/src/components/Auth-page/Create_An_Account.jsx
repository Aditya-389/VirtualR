


export default function CreateAccount() {
  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r from-zinc-500 to-zinc-900px-4">
        <form className="bg-neutral-800 p-8 rounded-lg w-full max-w-md shadow-md space-y-6">
            <h2 className="text-3xl font-semibold text-white text-center">Create Account</h2>

            <div>
                <label className="block text-sm text-gray-300 mb-1">Full Name</label>
                <input 
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full px-4 py-2 rounded-md bg-neutral-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-500" 
                    required
                />
            </div>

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
                    placeholder="Create a password"
                    className="w-full px-4 py-2 rounded-md bg-neutral-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    required
                />
            </div>

            <div>
                <label className="block text-sm text-gray-300 mb-1">Confirm Password</label>
                <input
                    type="password"
                    placeholder="Confirm your password"
                    className="w-full px-4 py-2 rounded-md bg-neutral-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    required
                />
            </div>

            <button
                type="submit"
                className="w-full py-2 bg-orange-600 hover:bg-orange-700 rounded-md text-white font-semibold transition duration-300"
                >
                Create Account
            </button>
        </form>
    </div>
  );
}