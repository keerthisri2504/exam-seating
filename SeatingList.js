import axios from "axios";
import { useEffect, useState } from "react";

function SeatingList() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/seating/all")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Exam Seating Arrangement</h2>

      {data.map((item) => (
        <div key={item.id}>
          <p>Name: {item.student.name}</p>
          <p>Hall: {item.hall.hallName}</p>
          <p>Seat No: {item.seatNumber}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default SeatingList;