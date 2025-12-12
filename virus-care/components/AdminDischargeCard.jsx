"use client";

export default function AdminDischargeCard({ patients }) {
  const dischargeEligible = (temps) => {
    const last3 = temps.slice(-3);
    return last3.length === 3 && last3.every(t => t < 99);
  };

  const discharge = async (id) => {
    await fetch("/api/discharge", {
      method: "POST",
      body: JSON.stringify({ id })
    });
    alert("Patient discharged!");
  };

  return (
    <div>
      <h2>Admin: Discharge Panel</h2>
      {patients.map(p => (
        <div key={p.id} style={{ marginBottom: 10 }}>
          {p.name} —
          {p.discharged ? "Discharged ✔" :
          dischargeEligible(p.temperatureRecords) ?
          <button onClick={() => discharge(p.id)}>Approve Discharge</button>
          : "Not Eligible"}
        </div>
      ))}
    </div>
  );
}
