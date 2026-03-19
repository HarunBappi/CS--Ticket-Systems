import React, { use } from "react";
import Ticket from "../Ticket/Ticket";

const Tickets = ({ ticketsPromise, handleTickets, taskStatus, handleCompleteTask, resolved }) => {
  const tickets = use(ticketsPromise);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 py-5">
      <div className="col-span-3">
        <h1 className="text-xl font-semibold mb-2">Coustomer Tickets</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {tickets.filter(ticket => !resolved.find(t => t.id === ticket.id))
          .map((ticket) => (
            <Ticket
              key={ticket.id}
              ticket={ticket}
              handleTickets={handleTickets}
            ></Ticket>
          ))}
        </div>
      </div>
      {/* Task and Resolved  */}
      <div className="space-y-2">
        <div className="space-y-1">
          <h3 className="text-xl font-semibold mb-2">Task Status</h3>
          <div>
            {taskStatus == 0
              ? <p className="text-[10px] text-gray-400">Select a ticket to add to Task Status</p>
              : <div className="flex flex-col gap-3">
            {taskStatus.map((ticket) => (
              
                <div key={ticket.id} className="card bg-base-100 card-xs shadow-sm">
                <div className="card-body">
                  <h2 className="text-sm font-semibold text-black">{ticket.title}</h2>
                  <div className="">
                    <button onClick={()=> handleCompleteTask(ticket)} className="btn bg-green-700 w-full text-white">Complete</button>
                  </div>
                </div>
              </div>
             
            ))}
             </div>}
              
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold">Resolved Task</h3>
          {
            resolved == 0 ? <p className="text-[10px] text-gray-400">No resolved tasks yet.</p> : resolved.map(ticket => <div key={ticket.id} className="bg-[#E0E7FF] shadow-sm px-2 py-1 text-sm font-semibold rounded-sm">
                <h2>{ticket.title}</h2>
            </div>)
          }
        </div>
      </div>
    </div>
  );
};

export default Tickets;
