import "./FormField.css";

function FormField({
  id,
  label,
  type = "text",
  value = "",
  onChange,
  options = [],
  placeholder,
  min,
  max,
  step,
  required = true,
}) {
  const isSelect = type === "select";

  return (
    <div className="form-field">
      <label
        className="form-field-label"
        htmlFor={id}
      >
        {label}
      </label>

      {isSelect ? (
        <select
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          required={required}
        >
          <option value="">
            {placeholder || "Select an option"}
          </option>

          {options.map((option) => {
            const optionValue =
              typeof option === "string"
                ? option
                : option.value;

            const optionLabel =
              typeof option === "string"
                ? option
                : option.label;

            return (
              <option
                key={optionValue}
                value={optionValue}
              >
                {optionLabel}
              </option>
            );
          })}
        </select>
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          required={required}
        />
      )}
    </div>
  );
}

export default FormField;