// Validaciones — named exports

// Valida que los campos del formulario de sesión estén completos
export const validateSession = ({ name, category, duration, capacity, level }) => {
  const errors = [];
  if (!name?.trim())                      errors.push('El nombre es obligatorio');
  if (!category)                          errors.push('Selecciona una categoría');
  if (!duration || Number(duration) < 1)  errors.push('La duración debe ser mayor a 0');
  if (capacity === '' || capacity === undefined) errors.push('La capacidad es obligatoria');
  if (!level)                             errors.push('Selecciona un nivel');
  return errors;
};