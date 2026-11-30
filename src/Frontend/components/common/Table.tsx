
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function Table() {
    return (
        <div className="w-full overflow-x-auto rounded-2xl border border-(--color-border) bg-(--color-surface) shadow-sm">

            <table className="w-full min-w-175 table-fixed text-center">

                {/* Table Header */}
                <thead className="bg-(--color-input-background)">
                    <tr>
                        <th className="border-b border-(--color-border) px-4 py-5 text-sm font-bold text-(--primary-color)">
                            Employee Name
                        </th>


                        <th className="border-b border-(--color-border) px-4 py-5 text-sm font-bold text-(--primary-color)">
                            Status
                        </th>
                    </tr>
                </thead>

                {/* Table Body */}
                <tbody>
                    <tr className="border-b border-(--color-border) transition-colors hover:bg-(--color-input-background)">

                        <td className="px-4 py-5 text-sm font-medium text-(--text-primary)">
                            Ahmed Mohamed
                        </td>


                        <td className="px-4 py-5">
                            <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-(--color-approved)">
                                Approved
                            </span>
                        </td>

                    </tr>
                </tbody>

            </table>

            {/* Pagination */}
            <div className="flex justify-between items-center  px-6 py-4">
                <span className="text-xs text-(--text-muted">Data Table Is Here.</span>

                <div className="flex items-center justify-center gap-3 bg-(--color-surface)">
                    <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-(--color-border) text-(--text-secondary) transition hover:bg-(--color-input-background)" >
                        <FiChevronLeft size={18} />
                    </button>

                    <button className="flex h-9 w-9 items-center justify-center rounded-lg bg-(--primary-color) text-sm font-semibold text-white" >
                        1
                    </button>

                    <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-(--color-border) text-(--text-secondary) transition hover:bg-(--color-input-background)" >
                        <FiChevronRight size={18} />
                    </button>
                </div>
            </div>

        </div>
    );
}
