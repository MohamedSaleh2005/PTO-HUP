
import { FiUsers, FiClock, FiCheckCircle, FiXCircle } from "react-icons/fi";

export default function DashboardCard() {
    const cards = [
        { title: "Total Employees", value: "248", description: "Active employees", icon: FiUsers },
        { title: "Pending Requests", value: "18", description: "Awaiting approval", icon: FiClock },
        { title: "Approved Requests", value: "126", description: "This month", icon: FiCheckCircle },
        { title: "Rejected Requests", value: "12", description: "This month", icon: FiXCircle },
    ];

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((card) => {
                const Icon = card.icon;

                return (

                    <div className="rounded-2xl border border-(--color-border) bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

                        <div className="flex items-center justify-between gap-3">
                            <h3 className="text-sm font-semibold text-(--text-secondary)">
                                {card.title}
                            </h3>

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FF]">
                                <Icon size={21} className="text-(--primary-color)" />
                            </div>
                        </div>

                        <div className="mt-3">
                            <h2 className="text-3xl font-bold text-(--primary-color)">
                                {card.value}
                            </h2>

                            <p className="mt-1 text-xs text-(--text-muted)">
                                {card.description}
                            </p>
                        </div>

                        <div className="mt-3 h-1 rounded-full bg-(--color-border)">
                            <div className="h-full w-2/3 rounded-full bg-(--primary-color)" />
                        </div>

                    </div>

                );
            })}
        </div>
    );
}
