import Table from "../../../components/common/Table";

export default function HREmployees() {
  return (
    <section className="space-y-5">
      <div className="justify-end flex">
        <button className="aurora-btn">New Employee</button>
      </div>
      <Table />
    </section>
  )
}
