import React from "react";

const Ticket = ({ ticket }) => {
  const {id, title, description, customer, priority, status, createdAt } = ticket;

//   const handleStatus = (id) =>{

//   }

  return (
    <div>
      <div className="">
        <div className="card w-96 bg-base-100 card-xs shadow-sm">
          <div className="card-body">
            <div className="flex items-center justify-between">
                <h2 className="card-title">X{title}</h2>
                <div className={`flex items-center gap-2 px-2 py-1 rounded-xl ${status ==='Open' ? 'bg-green-200 text-green-600' : 'bg-yellow-200 text-yellow-600'}`}>
                    <div className={`w-3 h-3 rounded-full ${
                    status === 'Open' ? 'bg-green-500' : 'bg-yellow-500'
                }`}>
                </div>
                    <p>{status}</p>
                </div>
            </div>
            <div>
                <p>{description}</p>
            </div>
            
            <div className="justify-end card-actions">
              <button className="btn btn-primary">Buy Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ticket;
