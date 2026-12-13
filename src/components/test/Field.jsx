function Field({ label, type }) {
  return (
    <label>
      {label}
      <input type={type} />
    </label>
  );
}

export default Field;
