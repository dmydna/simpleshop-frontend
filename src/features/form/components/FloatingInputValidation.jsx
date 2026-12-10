import { FORMATTERS } from "@/utils/string";
import { FloatingLabel } from "react-bootstrap";
import Form from "react-bootstrap/Form";
// O también:
// import { Form } from 'react-bootstrap';

// TODO: implementar InputValidation version Floating
// 1. modificar CSS para floating siempre que arriba
// 2. habilitar placeholder
export default function FloatingInputValidation({
  name,
  label,
  type = "text",
  placeholder,
  as,
  rows,
  watch,
  errors = {},
  register,
  isDisabled = false,
  mask,
  setValue
}) {

    const registered = register(name);
    const formatter = typeof mask === "function" ? mask : FORMATTERS[mask];

    const handleChange = (e) => {
        if (!formatter) {
            registered.onChange(e);
            return;
        }

        const formatted = formatter(e.target.value);
        e.target.value = formatted;
        registered.onChange(e);

        if (setValue) {
            setValue(name, formatted, { shouldValidate: true, shouldDirty: true });
        }
    };


  return (
    <Form.Group className="mb-3">
      <FloatingLabel
        controlId={`floating-${name}`}
        label={label || name || ""}
        className="mb-3"
      >
        <Form.Control
          type={type}
          name={name}
          placeholder={placeholder || `Ingrese ${name}`}
          // React Hook Form maneja el valor y el onChange automáticamente
          {...register(name)}
          onChange={handleChange}
          disabled={isDisabled}
          spellCheck="false"
          style={
            as === "textarea" ? { minHeight: "100px", resize: "vertical" } : {}
          }
          as={as || "input"}
          rows={rows || 8}
          // Si el campo tiene error, añadimos clase visual (opcional)
          isInvalid={!!errors[name]}
        />
        {/* Mensaje de error de Zod */}
        {errors[name] && (
          <div className="invalid-feedback d-block">{errors[name].message}</div>
        )}
      </FloatingLabel>
    </Form.Group>
  );
}
