function MedicineCard({ medicine }) {
  return (
    <div>
      <h3>{medicine.name}</h3>

      <p>{medicine.dosage}</p>

      <p>{medicine.frequency}</p>
    </div>
  );
}

export default MedicineCard;