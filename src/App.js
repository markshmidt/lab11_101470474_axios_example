import './App.css';
import axios from "axios"
import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [persons, setPersons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`https://randomuser.me/api/?results=10`)
      .then(res => {
        console.log(res.data);
        const persons = res.data.results;
        setPersons(persons);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching users:", error);
        setLoading(false);
      });
  }, [])

  return (
    <div className="App">
      <div className="container py-5">
        <h1 className="text-center mb-4 text-primary">User List</h1>
        
        {loading ? (
          <div className="text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div>
            {persons.map((person) => (
              <div key={person.login.uuid} className="card mb-3 shadow-sm">
                <div className="row g-0">
                  <div className="col-md-2 d-flex align-items-center justify-content-center p-3">
                    <img 
                      src={person.picture.large} 
                      alt={`${person.name.first} ${person.name.last}`}
                      className="rounded-circle border border-primary border-3"
                      style={{ width: '100px', height: '100px' }}
                    />
                  </div>
                  <div className="col-md-10">
                    <div className="card-body">
                      <h5 className="card-title text-primary">
                        {person.name.title} {person.name.first} {person.name.last}
                      </h5>
                      <p className="text-muted mb-2">
                        <strong>@{person.login.username}</strong>
                      </p>
                      <div className="row">
                        <div className="col-md-6">
                          <p className="mb-1">
                            <strong>Email:</strong> <span className="text-muted">{person.email}</span>
                          </p>
                          <p className="mb-1">
                            <strong>Phone:</strong> <span className="text-muted">{person.phone}</span>
                          </p>
                        </div>
                        <div className="col-md-6">
                          <p className="mb-1">
                            <strong>Location:</strong> <span className="text-muted">{person.location.city}, {person.location.state}, {person.location.country}</span>
                          </p>
                          <p className="mb-1">
                            <strong>Age:</strong> <span className="text-muted">{person.dob.age} years old</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;