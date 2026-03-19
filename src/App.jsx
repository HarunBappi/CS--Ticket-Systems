import { Suspense, useMemo, useState } from "react";
import Banner from "./Components/Banner/Banner";
import Footer from "./Components/Footer/Footer";
import Navbar from "./Components/Navbar/Navbar";
import Tickets from "./Components/Tickets/Tickets";
import { toast, ToastContainer } from "react-toastify";

function App() {
  const ticketsPromise = useMemo(
    () => fetch("ticket.json").then((res) => res.json()),
    [],
  );
  const [taskStatus, setTaskStatus] = useState([]);
  const [resolved, setResolved] = useState([]);

  const handleTickets = (ticket) => {
    const exitsTicket = taskStatus.find((task) => task.id === ticket.id);
    if (exitsTicket) {
      toast.warning("Already Added.");
    } else {
      const newTicketStatus = [...taskStatus, ticket];
      toast.success("Ticket Added in Task Status")
      setTaskStatus(newTicketStatus);
    }
  };

  const handleCompleteTask = (ticket) => {
    const updateTask = taskStatus.filter((task) => task.id !== ticket.id);
    setTaskStatus(updateTask);
    toast('Your Task is Complete!')
    setResolved([...resolved, ticket]);
  };

  return (
    <>
      {/* Navbar */}
      <Navbar></Navbar>
      <div className="bg-[#F5F5F5]">
        {/* Banner */}
        <Banner
          taskStatus={taskStatus.length}
          resolved={resolved.length}
        ></Banner>
        {/* Tickets  */}
        <div className="w-10/12 mx-auto">
          <Suspense
            fallback={
              <p>
                <span className="loading loading-ring loading-xs"></span>
                <span className="loading loading-ring loading-sm"></span>
                <span className="loading loading-ring loading-md"></span>
                <span className="loading loading-ring loading-lg"></span>
                <span className="loading loading-ring loading-xl"></span>
              </p>
            }
          >
            <Tickets
              ticketsPromise={ticketsPromise}
              handleTickets={handleTickets}
              handleCompleteTask={handleCompleteTask}
              taskStatus={taskStatus}
              resolved={resolved}
            ></Tickets>
          </Suspense>
        </div>
      </div>
      {/* Footer */}
      <div className="bg-[#000000] text-white">
        <Footer></Footer>
      </div>
<ToastContainer></ToastContainer>
    </>
  );
}
export default App;
