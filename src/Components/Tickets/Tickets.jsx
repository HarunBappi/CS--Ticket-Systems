import React, { use } from 'react';
import Ticket from '../Ticket/Ticket';

const Tickets = ({ticketsPromise}) => {
    const tickets = use(ticketsPromise)
    console.log(tickets)
    return (
        <div className='grid grid-cols-1 lg:grid-cols-4 gap-6 py-5'>
            <div className='col-span-3'>
                <h1>Coustomer Tickets</h1>
                <h2>tickets : {tickets.length}</h2>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-5'>
                    {
                    tickets.map(ticket => <Ticket key={ticket.id} ticket={ticket}></Ticket>)
                }
                </div>
            </div>
            {/* Task and Resolved  */}
            <div className='space-y-2'>
                <div className='space-y-1'>
                    <h3 className='text-xl font-semibold'>Task Status</h3>
                    <p className='text-xs text-gray-400'>Select a ticket to add to Task Status</p>
                </div>
                <div className='space-y-1'>
                    <h3 className='text-xl font-semibold'>Resolved Task</h3>
                    <p className='text-xs text-gray-400'>No resolved tasks yet.</p>
                </div>
            </div>
            
        </div>
    );
};

export default Tickets;