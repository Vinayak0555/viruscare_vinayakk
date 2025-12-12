"use client";

export default function DoctorVisitCard({ patients }) {
  const visit = async (id) => {
    await fetch("/api/visit", {
      method: "POST",
      body: JSON.stringify({ id })
    });
    alert("Visit marked!");
  };

  return (
    <div>
      <h2>Doctor: Mark Visit</h2>
      {patients.map(p => (
        <div key={p.id} style={{ marginBottom: 10 }}>
          {p.name}
          <button onClick={() => visit(p.id)} style={{ marginLeft: 10 }}>
            {p.doctorVisited ? "Visited ✔" : "Mark Visit"}
          </button>
        </div>
      ))}
    </div>
  );
}
