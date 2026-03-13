import React, { useState, useEffect } from 'react';
import DonorCard from './components/DonorCard';
import FilterBar from './components/FilterBar';
import './App.css';

function App() {
  const [donors, setDonors] = useState([]);
  const [filteredDonors, setFilteredDonors] = useState([]);
  const [selectedBloodGroup, setSelectedBloodGroup] = useState('All');
  const [searchCity, setSearchCity] = useState('');
  const [sortByAvailability, setSortByAvailability] = useState(false);
  const [requestStatus, setRequestStatus] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

  // Donor Uthao

  useEffect(() => {
    const fetchDonors = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) 
          throw new Error('Network not responding, Please try again later !');

        const data = await response.json();

        // User ko Map krna hai
        const donorsData = data.map((user) => ({
          id: user.id,
          name: user.name,
          city: user.address.city,
          bloodGroup: bloodGroups[Math.floor(Math.random() * bloodGroups.length)],
          available: Math.random() > 0.1,
        }));

        setDonors(donorsData);
        setFilteredDonors(donorsData);
      } catch (err) {
        setError('Failed to load. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchDonors();
  }, []);

  // Filter krne par re-fetch 

  useEffect(() => {
    let filtered = [...donors];

    // Blood group


    if (selectedBloodGroup !== 'All') {
      filtered = filtered.filter(donor => donor.bloodGroup === selectedBloodGroup);
    }

    // City Search

    if (searchCity.trim() !== '') {
      filtered = filtered.filter(donor =>
        donor.city.toLowerCase().includes(searchCity.toLowerCase())
      );
    }

    // Sort { available donors pehle aane chaiye }

    if (sortByAvailability) {
      filtered.sort((a, b) => (a.available === b.available ? 0 : a.available ? -1 : 1));
    }

    setFilteredDonors(filtered);
  }, [selectedBloodGroup, searchCity, sortByAvailability, donors]);

  // Total donors

  const availableCount = filteredDonors.filter(donor => donor.available).length;

  // Helpers

  const bloodGrpChange = (e) => setSelectedBloodGroup(e.target.value);
  const searchAct = (e) => setSearchCity(e.target.value);
  const sortKro = (e) => setSortByAvailability(e.target.checked);

  const requestM = (donorId) => {
    setRequestStatus(prev => ({ ...prev, [donorId]: true }));
  };

  if (loading) 
    return <div className="spinner">Loading donors.... 🔃</div>;
  if (error) 
    return <div className="error">{error} 🚨</div>;

  return (
    <div className="appContainer">
      <h1>Blood Donor Finder 🩸</h1>

      <FilterBar
        bloodGroups={bloodGroups}
        selectedBloodGroup={selectedBloodGroup}
        onBloodGroupChange={bloodGrpChange}
        searchCity={searchCity}
        onSearchChange={searchAct}
        sortByAvailability={sortByAvailability}
        onSortChange={sortKro}
      />

      <p className="availableCount">
        Total Available Donors : <b>{availableCount}</b>
      </p>

      {filteredDonors.length === 0 ? (
        <p className="noDonors"> No matching donors found ☹️</p>
      ) : (
        <div className="donorList">
          {filteredDonors.map(donor => (
            <DonorCard
              key={donor.id}
              donor={donor}
              isRequested={requestStatus[donor.id] || false}
              onRequest={() => requestM(donor.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;