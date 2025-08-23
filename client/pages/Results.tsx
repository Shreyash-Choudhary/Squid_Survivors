import { useLocation } from "react-router-dom";

const Results = () => {
  const location = useLocation();
  const prescription = location.state?.prescription;

  if (!prescription) return <p className="p-6 text-red-600">No prescription data found.</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold mb-4">Prescription Results</h1>

      <p><strong>ID:</strong> {prescription.id}</p>
      <p><strong>Created At:</strong> {new Date(prescription.createdAt).toLocaleString()}</p>

      <h2 className="mt-6 text-xl font-semibold">Medicines</h2>
      {prescription.medicines && prescription.medicines.length > 0 ? (
        <ul className="list-disc pl-6 space-y-1 mt-2">
          {prescription.medicines.map((med: any) => (
            <li key={med.id}>
              <span className="font-medium">{med.name}</span> – {med.dose} – {med.frequency}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-600 mt-2">No medicines found in this prescription.</p>
      )}
    </div>
  );
};

export default Results;
