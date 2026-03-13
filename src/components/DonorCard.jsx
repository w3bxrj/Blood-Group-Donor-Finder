import React from 'react';

function DonorCard({ donor, isRequested, onRequest }) {
  return (
    <div className={`donorCard ${!donor.available ? 'unavailable' : ''}`}>
      <h3>{donor.name}</h3>
      <p><span>Blood Group:</span> {donor.bloodGroup}</p>
      <p><span>City:</span> {donor.city}</p>
      <p className={`availability ${donor.available ? 'available' : 'notAvailable'}`}>
        {donor.available ? '🟢 Available' : '🔴 Not Available'}
      </p>
      <button
        onClick={onRequest}
        disabled={!donor.available || isRequested}
        className={isRequested ? 'request-sent' : ''}
      >
        {isRequested ? '✅ Request Sent' : '🆘 Request Help'}
      </button>
    </div>
  );
}

export default DonorCard;