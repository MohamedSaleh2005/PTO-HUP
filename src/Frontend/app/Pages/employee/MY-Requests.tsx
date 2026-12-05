import Table from "../../../components/common/Table";

export default function MYRequests() {
  return (
    <section className="space-y-5">
      <div className="justify-end flex">
        <button className="aurora-btn">New Request</button>
      </div>
      <Table />
    </section>
  )
}
