import { FiSearch, FiBell, FiChevronDown, FiMenu, FiUser, } from "react-icons/fi";

type HeaderProps = {
  title: string;
  onMenuClick: () => void;
};

function Header({ title , onMenuClick} : HeaderProps) {
    
    return (
        <header className="sticky h-18 top-0 z-40 w-full border-b border-(--color-border) bg-(--color-surface) px-4 py-4 shadow-xs sm:px-6 lg:px-8">

            <div className="flex items-center justify-between gap-4">

                {/* Left Section */}
                <div className="flex items-center gap-4">

                    {/* Mobile Menu */}
                    <button onClick={onMenuClick} className="rounded-lg p-2 text-(--text-secondary) transition hover:bg-(--color-input-background) hover:text-(--primary-color) lg:hidden">
                        <FiMenu className="text-2xl" />
                    </button>

                    {/* Page Title */}
                        <h1 className="text-xl font-semibold text-(--text-primary) sm:text-2xl">{title}</h1>
                   
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-3 sm:gap-5">

                    {/* Search */}
                    <div className="hidden items-center gap-2 rounded-xl border border-(--color-input-border) bg-(--color-input-background) px-3 transition focus-within:border-(--primary-color) md:flex">
                        <FiSearch className="text-lg text-(--text-muted)" />

                        <input type="text" placeholder="Search..." className="h-10 w-36 bg-transparent text-sm text-(--text-primary) outline-none placeholder:text-(--text-muted) lg:w-52" />
                    </div>

                    {/* Notifications */}
                    <button className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-(--color-input-border) bg-(--color-input-background) text-(--text-secondary) transition hover:border-(--primary-color) hover:text-(--primary-color)">
                        <FiBell className="text-xl" />

                        <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-(--color-rejected)" />
                    </button>

                    {/* Divider */}
                    <div className="hidden h-9 w-px bg-(--color-border) sm:block" />

                    {/* User Profile */}
                    <div className="flex cursor-pointer items-center gap-2 sm:gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-(--primary-color)/10 text-(--primary-color)">
                            <FiUser className="text-xl" />
                        </div>

                        <div className="hidden sm:block">
                            <p className="text-sm font-semibold text-(--text-primary)">Mohamed Saleh</p>
                            <p className="text-xs text-(--text-secondary)">Employee</p>
                        </div>

                        <FiChevronDown className="hidden text-lg text-(--text-muted) sm:block" />

                    </div>

                </div>

            </div>
        </header>
    );
}

export default Header;
