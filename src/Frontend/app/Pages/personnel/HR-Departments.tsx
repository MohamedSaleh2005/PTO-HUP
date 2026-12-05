import Table from "../../../components/common/Table";

export default function HRDepartments() {
  return (
    <section className="space-y-5">
      <div className="justify-end flex">
        <button className="aurora-btn">New Department</button>
      </div>
      <Table />
    </section>
  )
}
