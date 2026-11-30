
import { FiX, FiUser, FiMail } from "react-icons/fi";

export default function FormModal() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/20 p-4">

      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-(--color-border) bg-(--color-surface) shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-(--color-border) bg-(--color-input-background) px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-(--text-primary)">Add New Employee</h2>
            <p className="mt-1 text-sm text-(--text-secondary)">Enter employee information below</p>
          </div>

          <button className="flex h-9 w-9 items-center justify-center rounded-lg text-(--text-secondary) transition hover:bg-white hover:text-red-500">
            <FiX size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {/* Employee Name */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-(--text-primary)">
                Employee Name
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-(--color-input-border) bg-(--color-input-background) px-4 py-3 focus-within:border-(--primary-color)">
                <FiUser className="shrink-0 text-(--text-muted)" />
                <input type="text" placeholder="Enter employee name" className="w-full min-w-0 bg-transparent text-sm text-(--text-primary) outline-none placeholder:text-(--text-muted)" />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-(--text-primary)">
                Email Address
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-(--color-input-border) bg-(--color-input-background) px-4 py-3 focus-within:border-(--primary-color)">
                <FiMail className="shrink-0 text-(--text-muted)" />
                <input type="email" placeholder="Enter email address" className="w-full min-w-0 bg-transparent text-sm text-(--text-primary) outline-none placeholder:text-(--text-muted)" />
              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-(--color-border) px-6 py-5">
          <button className="cursor-pointer rounded-xl border border-(--color-border) px-5 py-2.5 text-sm font-semibold text-(--text-secondary) transition hover:bg-(--color-input-background)">Cancel</button>
          <button className="aurora-btn">Save Changes</button>
        </div>

      </div>
    </div>
  );
}
