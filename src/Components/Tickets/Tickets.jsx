import React, { use } from 'react';
import Ticket from '../Ticket/Ticket';

const Tickets = ({ticketsPromise}) => {
    const tickets = use(ticketsPromise)
    console.log(tickets)
    return (
        <div className='grid grid-cols-4 gap-6'>
            <div className='col-span-3'>
                <h1>Coustomer Tickets</h1>
                <h2>tickets : {tickets.length}</h2>
                <div className='grid grid-cols-2 gap-5'>
                    {
                    tickets.map(ticket => <Ticket key={ticket.id} ticket={ticket}></Ticket>)
                }
                </div>
            </div>
            <div>
                <h3>Task Status</h3>
            </div>
            
        </div>
    );
};

export default Tickets;