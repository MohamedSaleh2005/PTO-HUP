
import { FiCalendar, FiLogOut, FiChevronLeft } from "react-icons/fi";
import { menuItems } from "./menuItems";
import { Link, useLocation } from "react-router-dom";

type SideBarProps = {
    isSidebarOpen: boolean;
    onClose: () => void;
};

function SideBar({ isSidebarOpen, onClose }: SideBarProps) {
    const location = useLocation();
    const pathname = location.pathname;

    return (
        <>
            {isSidebarOpen && (<div className="sidebar-overlay" onClick={onClose} />)}

            <aside className={`sidebar ${isSidebarOpen ? "sidebar-open" : ""} flex h-screen w-64 shrink-0 shadow-xs flex-col border-r border-(--color-border) bg-(--color-surface)`}>

                {/* Logo */}
                <div className="flex h-18 items-center justify-between border-b border-(--color-border) px-6">

                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--primary-color) text-white shadow-md shadow-blue-200">
                            <FiCalendar className="text-2xl" />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold text-(--text-primary)">PTO</h1>
                            <p className="text-xs text-(--text-muted)">Leave Management</p>
                        </div>
                    </div>

                    <button className="hidden rounded-lg p-2 text-(--text-muted) transition hover:bg-(--color-input-background) hover:text-(--primary-color) lg:block">
                        <FiChevronLeft />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-7">

                    {menuItems["MANAGER"].map((group) => (
                        <div key={group.title}>
                            <p className="mb-3 px-3 text-xs font-bold tracking-wider text-(--text-muted)">{group.title}</p>
                            <div className="space-y-1">

                                {group.items.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = pathname === item.path;

                                    return (
                                        <Link key={item.path} to={item.path} onClick={onClose} className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${isActive ? "bg-(--primary-color)/10 text-(--primary-color) shadow-sm" : "text-(--text-secondary) hover:bg-(--color-input-background) hover:text-(--primary-color)"}`}>
                                            <Icon className="text-xl" />
                                            <span>{item.label}</span>
                                            {isActive && (<span className="ml-auto h-2 w-2 rounded-full bg-(--primary-color)" />)}
                                        </Link>
                                    );
                                })}

                            </div>
                        </div>
                    ))}

                </nav>

                {/* Bottom Section */}
                <div className="space-y-2 border-t border-(--color-border) p-4">
                    <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-(--color-rejected) transition hover:bg-red-50">
                        <FiLogOut className="text-xl" />
                        Logout
                    </button>
                </div>

            </aside>
        </>
    );
}

export default SideBar;
