import React from "react";

const Ticket = ({ ticket, handleTickets }) => {
  const { title, description, customer, priority, status, createdAt } = ticket;
  return (
   <div>
     <div
      className=""
      onClick={(e) => {
        e.preventDefault();
        handleTickets(ticket);
      }}
    >
      <div className="card bg-base-100 card-xs shadow-sm">
        <div className="card-body">
          {/* Title Ans Status */}
          <div className="flex items-center justify-between">
            <h2 className="card-title">{title}</h2>
            <div
              className={`flex items-center gap-2 px-2 py-1 rounded-xl ${status === "Open" ? "bg-green-200 text-green-600" : "bg-yellow-200 text-yellow-600"}`}
            >
              <div
                className={`w-3 h-3 rounded-full ${
                  status === "Open" ? "bg-green-500" : "bg-yellow-500"
                }`}
              ></div>
              <p>{status}</p>
            </div>
          </div>
          {/* Description */}
          <div>
            <p>{description}</p>
          </div>
          {/* Name, Priority and CreateAd */}
          <div className="flex items-center justify-between mt-3">
            <div
              className={`${
                priority === "High Priority"
                  ? "text-red-500"
                  : priority === "Medium Priority"
                    ? "text-yellow-500"
                    : "text-green-500"
              }`}
            >
              <p>{priority}</p>
            </div>
            <div className="flex items-center gap-2">
              <h2 className="lg:text-sm font-medium">{customer}</h2>
              <p className="flex items-center gap-1">
                <i className="fa-regular fa-calendar"></i>
                {createdAt}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
   </div>
  );
};

export default Ticket;
