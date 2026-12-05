import { FiUsers, FiClock, FiCheckCircle, FiXCircle } from "react-icons/fi";
import Card from "../../../components/common/Card";
import Table from "../../../components/common/Table";

export default function Dashboard() {
  const cards = [
        { title: "Total Employees", value: "248", description: "Active employees", icon: FiUsers },
        { title: "Pending Requests", value: "18", description: "Awaiting approval", icon: FiClock },
        { title: "Approved Requests", value: "126", description: "This month", icon: FiCheckCircle },
        { title: "Rejected Requests", value: "12", description: "This month", icon: FiXCircle },
    ];
  return (
    <section className="space-y-5">
      <Card cards={cards}/>
      <Table/>
    </section>
  )
}
