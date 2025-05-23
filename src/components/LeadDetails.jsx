import React from 'react';
import { leadDetailsData } from '../data/LeadDetailsData';

const LeadDetails = () => {
  const { name, email, original, revival } = leadDetailsData;

  return (
    <div className="p-4 bg-white shadow rounded-md mb-4">
      <h2 className="font-semibold text-center text-2xl mb-2">{name}</h2>
      <p className="text-center text-neutral-600">Email: {email}</p>
      <br />
      <div className="flex justify-between mt-4">
        <div>
          <h3 className="text-lg mb-2">
            {original.label}
            <span className={`h-5 w-5 ml-2 rounded-full inline-block border-2 border-black ${original.color}`}></span>
          </h3>
          <p className="mb-1 text-neutral-600">Source: {original.source}</p>
          <p className="mb-1 text-neutral-600">Lead In: {original.leadIn}</p>
          <p className="mb-1 text-neutral-600">Interested Vehicle: {original.vehicle}</p>
          <p className="mb-1 text-neutral-600">Status: {original.status}</p>
        </div>
        <div>
          <h3 className="text-lg mb-2">
            {revival.label}
            <span className={`h-5 w-5 ml-2 rounded-full inline-block border-2 border-black ${revival.color}`}></span>
          </h3>
          <p className="mb-1 text-neutral-600">Source: {revival.source}</p>
          <p className="mb-1 text-neutral-600">Lead In: {revival.leadIn}</p>
          <p className="mb-1 text-neutral-600">Interested Vehicle: {revival.vehicle}</p>
          <p className="mb-1 text-neutral-600">Status: {revival.status}</p>
        </div>
      </div>
    </div>
  );
};

export default LeadDetails;