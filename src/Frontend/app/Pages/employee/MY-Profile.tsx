type FormInput = {
  label: string;
  placeholder: string;
  value: string;
}
export default function MYProfile() {

  const formFields = [
    { label: "Employee Name", placeholder: "Enter employee name", value: "" },
    { label: "Email Address", placeholder: "Enter email address", value: "" },
    { label: "Department", placeholder: "Enter department", value: "" },
    { label: "Join Date", placeholder: "Enter issue date", value: "" },
    { label: "Position", placeholder: "Enter position", value: "" },
    { label: "Employee Code", placeholder: "Enter employee code", value: "" },
  ];
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 rounded-2xl border border-(--color-border) bg-white p-4 shadow-sm">
        {formFields.map((field: FormInput) => (
          <div key={field.label} className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-(--text-primary)">{field.label}</label>
            <input readOnly type="text" placeholder={field.placeholder} value={field.value} className="h-11 w-full rounded-xl border border-(--color-input-border) bg-(--color-input-background) px-4 text-sm text-(--text-primary) placeholder:text-(--text-muted) outline-none transition-all duration-200 hover:border-(--primary-color) focus:border-(--primary-color) focus:bg-(--color-surface) focus:ring-4 focus:ring-(--primary-color)/10" />
          </div>
        ))}
      </div>
      <p className="text-(--text-muted) text-sm ">Profile is read-only. Contact HR to change details.</p>
    </>
  )
}
