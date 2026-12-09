const findErrorKey = field =>
  field.errors?.[0] ?? Object.values(field.allErrors).flat()[0];

export { findErrorKey };
