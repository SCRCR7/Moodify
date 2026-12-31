const FormGroup = ({ label, placeholder, value, onChange }) => {
  return (
    <div className="formgroup">
      <label htmlFor={label}>{label}</label>
      <input
        value={value}
        onChange={onChange}
        type="text"
        placeholder={placeholder}
        name={label}
        id={label}
      />
    </div>
  );
};

export default FormGroup;
