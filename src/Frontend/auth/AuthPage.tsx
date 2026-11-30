import { FaRegUser } from "react-icons/fa";
import { FiCalendar, FiLock, FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";


function AuthPage() {

    return (
        <main className="flex  items-center justify-center bg-(--color-background) p-4 md:p-8">
            <div className="grid min-h-112.5 w-full max-w-6xl grid-cols-1 overflow-hidden rounded-3xl border border-(--color-border) shadow-xl shadow-blue-100/50 md:grid-cols-2">

                {/* Branding Section */}
                <section className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-(--primary-color) to-(--primary-dark) p-12 text-(--color-background) md:flex">

                    <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10" />

                    <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-white/10" />

                    {/* Logo */}
                    <div className="relative z-10 flex items-center gap-3">
                        <div className="rounded-xl bg-white/20 p-3">
                            <FiCalendar className="text-3xl" />
                        </div>

                        <span className="text-2xl font-bold tracking-wide">PTO</span>
                    </div>

                    {/* Description */}
                    <div className="relative z-10 max-w-md">
                        <h1 className="mb-6 text-4xl font-bold leading-tight"> Manage Your Time, <br /> Enjoy Your Life.</h1>
                        <p className="text-lg leading-8 text-(--text-color)"> A smarter way to manage leave requests, track balances, and keep your work organized.</p>
                    </div>

                    {/* Footer */}
                    <div className="relative z-10 text-sm text-(--text-color)">© 2026 PTO System. All rights reserved.</div>
                </section>

                {/* Login Form */}
                <section className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">

                    {/* Mobile Logo */}
                    <div className="mb-10 flex items-center gap-3 md:hidden">
                        <div className="rounded-xl bg-(--primary-color) p-3 text-(--text-color)">
                            <FiCalendar className="text-2xl" />
                        </div>

                        <span className="text-2xl font-bold text-(--text-primary)">PTO</span>
                    </div>

                    {/* Heading */}
                    <div className="mb-9">
                        <h2 className="mb-3 text-3xl font-bold text-(--text-primary)">Welcome Back!</h2>
                        <p className="text-sm text-(--text-muted)">Please enter your details to sign in to your account.</p>
                    </div>

                    <form className="space-y-6">

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-(--text-primary)">Email Address</label>

                            <div className="flex items-center gap-3 rounded-xl border border-(--color-input-border) bg-(--color-input-background) px-4 transition focus-within:border-(--primary-color) focus-within:ring-4 focus-within:ring-(--primary-color)/10">
                                <FaRegUser className="shrink-0 text-xl text-(--primary-color)" />
                                <input type="email" placeholder="Enter your email" className="h-13 w-full bg-transparent text-sm text-(--text-primary) outline-none placeholder:text-(--text-muted)" />
                            </div>
                        </div>


                        {/* Password */}
                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label className="text-sm font-semibold text-(--text-primary)">Password</label>
                                <button type="button" className="text-sm font-semibold text-(--primary-color) transition hover:text-(--primary-dark)" >Forgot Password?</button>
                            </div>


                            <div className="flex items-center gap-3 rounded-xl border border-(--color-input-border) bg-(--color-input-background) px-4 transition focus-within:border-(--primary-color) focus-within:ring-4 focus-within:ring-(--primary-color)/10">
                                <FiLock className="shrink-0 text-xl text-(--primary-color)" />
                                <input placeholder="Enter your password" className="h-13 w-full bg-transparent text-sm text-(--text-primary) outline-none placeholder:text-(--text-muted)" />
                                <button type="button" className="text-xl text-(--text-muted) transition hover:text-(--primary-color)" ></button>
                            </div>
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center gap-2">
                            <input type="checkbox" id="remember" className="h-4 w-4 cursor-pointer accent-(--primary-color)" />
                            <label htmlFor="remember" className="cursor-pointer text-sm text-(--text-secondary)" >Remember me</label>
                        </div>

                        {/* Submit Button */}
                        <Link to="/dashboards/ManagerDashboard" className="aurora-btn w-full " >Sign In<FiArrowRight className="text-xl transition-transform group-hover:translate-x-1" /></Link>

                    </form>

                    {/* Footer */}
                    <p className="mt-10 text-center text-xs text-(--text-muted)">Secure access to your PTO workspace.</p>

                </section>
            </div>
        </main>
    );
}

export default AuthPage;
