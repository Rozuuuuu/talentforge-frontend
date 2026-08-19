import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Auth: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(email, password);
            navigate('/candidate/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            // CSRF is handled inside register()
            await register({
                first_name: firstName,
                last_name: lastName,
                email,
                password,
                password_confirmation: confirmPassword,
            });
            navigate('/candidate/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen w-full bg-white">
            {/* LEFT PANEL - Branding */}
            <div className="hidden lg:flex w-1/2 bg-[#00288e] flex-col justify-center items-center p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00288e] to-[#173bab] opacity-80 z-0"></div>
                <div className="z-10 flex flex-col items-center text-center max-w-lg">
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
                            TalentForge
                        </h1>
                        <p className="text-lg text-[#dde1ff]">Hire Smarter, Faster.</p>
                    </div>
                    <div className="w-full max-w-md mt-8">
                        <img
                            className="w-full h-auto object-contain drop-shadow-2xl"
                            alt="Rocket illustration"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDH8AEPpPaFvDwJsK53sYrUjt_K6SsaDgiQ0K7Gg8kEMI0_UKJT_GvzmhiIQc8rdBVBtzoQF3mLCwFae6ZbSZBuZclrkAQEHIdtWjZ8cIOBPRNi4lw1Cm6wl9LZ0nd6jIswfbVatBsvQJD2bB-XyXxT8tVOertbAJy61SPj1JOqOgB_jcw_qf9i8LVGJo87VLHMeyI6riVEB_UJMyAtkhHdIEgn4l9dKqIvePJrYyC9VB363pR2v9xf"
                        />
                    </div>
                </div>
                <div className="absolute bottom-8 left-8 right-8 z-10 flex justify-between items-center text-[#dde1ff] text-sm">
                    <span>© 2024 TalentForge Inc.</span>
                    <div className="flex gap-4">
                        <a className="hover:text-white transition-colors" href="#">Privacy</a>
                        <a className="hover:text-white transition-colors" href="#">Terms</a>
                    </div>
                </div>
            </div>

            {/* RIGHT PANEL - Auth Form */}
            <div className="flex flex-col w-full lg:w-1/2 bg-white justify-center items-center p-4 sm:p-8 lg:p-12">
                <div className="w-full max-w-md">
                    {/* Tabs */}
                    <div className="flex mb-8 border-b border-[#c4c5d5]">
                        <button
                            className={`flex-1 pb-2 text-center text-sm font-semibold transition-colors hover:bg-[#f3f4f6] rounded-t-lg ${
                                activeTab === 'login'
                                    ? 'text-[#00288e] border-b-2 border-[#00288e]'
                                    : 'text-[#444653] border-b-2 border-transparent hover:text-[#191c1e]'
                            }`}
                            onClick={() => setActiveTab('login')}
                        >
                            Login
                        </button>
                        <button
                            className={`flex-1 pb-2 text-center text-sm font-semibold transition-colors hover:bg-[#f3f4f6] rounded-t-lg ${
                                activeTab === 'register'
                                    ? 'text-[#00288e] border-b-2 border-[#00288e]'
                                    : 'text-[#444653] border-b-2 border-transparent hover:text-[#191c1e]'
                            }`}
                            onClick={() => setActiveTab('register')}
                        >
                            Register
                        </button>
                    </div>

                    {error && (
                        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    {activeTab === 'login' && (
                        <div>
                            <div className="mb-8 text-center lg:text-left">
                                <h2 className="text-xl font-semibold text-[#191c1e] mb-1">Welcome back</h2>
                                <p className="text-sm text-[#444653]">Please enter your details to sign in.</p>
                            </div>
                            <form className="space-y-6" onSubmit={handleLogin}>
                                <div>
                                    <label className="block text-xs font-medium text-[#191c1e] mb-1">Email</label>
                                    <div className="relative">
                                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#444653] text-xl">
                                            mail
                                        </span>
                                        <input
                                            className="w-full pl-10 pr-3 py-2 bg-[#f8f9fb] rounded-lg border border-[#c4c5d5] focus:outline-none focus:border-[#00288e] focus:ring-2 focus:ring-[#dde1ff] transition-all text-base text-[#191c1e] placeholder-[#6B7280]"
                                            placeholder="name@company.com"
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between items-center mb-1">
                                        <label className="block text-xs font-medium text-[#191c1e]">Password</label>
                                        <a className="text-xs font-medium text-[#00288e] hover:underline" href="#">
                                            Forgot password?
                                        </a>
                                    </div>
                                    <div className="relative">
                                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#444653] text-xl">
                                            lock
                                        </span>
                                        <input
                                            className="w-full pl-10 pr-3 py-2 bg-[#f8f9fb] rounded-lg border border-[#c4c5d5] focus:outline-none focus:border-[#00288e] focus:ring-2 focus:ring-[#dde1ff] transition-all text-base text-[#191c1e] placeholder-[#6B7280]"
                                            placeholder="••••••••"
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                                <button
                                    className="w-full bg-[#00288e] text-white py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm flex justify-center items-center gap-1"
                                    type="submit"
                                    disabled={loading}
                                >
                                    {loading ? 'Loading...' : 'Sign In'}
                                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                </button>
                            </form>
                            <div className="mt-8 relative flex items-center justify-center">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-[#c4c5d5]"></div>
                                </div>
                                <div className="relative bg-white px-3 text-xs font-medium text-[#444653]">
                                    Or continue with
                                </div>
                            </div>
                            <div className="mt-6 grid grid-cols-2 gap-4">
                                <button className="flex justify-center items-center gap-1 w-full py-2 bg-[#f8f9fb] rounded-lg border border-[#c4c5d5] hover:bg-[#f3f4f6] transition-colors text-sm font-semibold text-[#191c1e]">
                                    <span className="material-symbols-outlined text-lg">account_circle</span>
                                    Google
                                </button>
                                <button className="flex justify-center items-center gap-1 w-full py-2 bg-[#f8f9fb] rounded-lg border border-[#c4c5d5] hover:bg-[#f3f4f6] transition-colors text-sm font-semibold text-[#191c1e]">
                                    <span className="material-symbols-outlined text-lg">work</span>
                                    LinkedIn
                                </button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'register' && (
                        <div>
                            <div className="mb-8 text-center lg:text-left">
                                <h2 className="text-xl font-semibold text-[#191c1e] mb-1">Create an account</h2>
                                <p className="text-sm text-[#444653]">Join TalentForge and start hiring smarter.</p>
                            </div>
                            <form className="space-y-3" onSubmit={handleRegister}>
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-xs font-medium text-[#191c1e] mb-1">First Name</label>
                                        <input
                                            className="w-full px-3 py-2 bg-[#f8f9fb] rounded-lg border border-[#c4c5d5] focus:outline-none focus:border-[#00288e] focus:ring-2 focus:ring-[#dde1ff] transition-all text-base text-[#191c1e] placeholder-[#6B7280]"
                                            placeholder="Jane"
                                            type="text"
                                            value={firstName}
                                            onChange={(e) => setFirstName(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-[#191c1e] mb-1">Last Name</label>
                                        <input
                                            className="w-full px-3 py-2 bg-[#f8f9fb] rounded-lg border border-[#c4c5d5] focus:outline-none focus:border-[#00288e] focus:ring-2 focus:ring-[#dde1ff] transition-all text-base text-[#191c1e] placeholder-[#6B7280]"
                                            placeholder="Doe"
                                            type="text"
                                            value={lastName}
                                            onChange={(e) => setLastName(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-[#191c1e] mb-1">Work Email</label>
                                    <input
                                        className="w-full px-3 py-2 bg-[#f8f9fb] rounded-lg border border-[#c4c5d5] focus:outline-none focus:border-[#00288e] focus:ring-2 focus:ring-[#dde1ff] transition-all text-base text-[#191c1e] placeholder-[#6B7280]"
                                        placeholder="jane@company.com"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-[#191c1e] mb-1">Password</label>
                                    <input
                                        className="w-full px-3 py-2 bg-[#f8f9fb] rounded-lg border border-[#c4c5d5] focus:outline-none focus:border-[#00288e] focus:ring-2 focus:ring-[#dde1ff] transition-all text-base text-[#191c1e] placeholder-[#6B7280]"
                                        placeholder="Create a strong password"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-[#191c1e] mb-1">Confirm Password</label>
                                    <input
                                        className="w-full px-3 py-2 bg-[#f8f9fb] rounded-lg border border-[#c4c5d5] focus:outline-none focus:border-[#00288e] focus:ring-2 focus:ring-[#dde1ff] transition-all text-base text-[#191c1e] placeholder-[#6B7280]"
                                        placeholder="Repeat password"
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="pt-2">
                                    <button
                                        className="w-full bg-[#00288e] text-white py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm"
                                        type="submit"
                                        disabled={loading}
                                    >
                                        {loading ? 'Loading...' : 'Create Account'}
                                    </button>
                                </div>
                                <p className="text-center text-xs font-medium text-[#444653] mt-3">
                                    By creating an account, you agree to our{' '}
                                    <a className="text-[#00288e] hover:underline" href="#">Terms of Service</a> and{' '}
                                    <a className="text-[#00288e] hover:underline" href="#">Privacy Policy</a>.
                                </p>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Auth;