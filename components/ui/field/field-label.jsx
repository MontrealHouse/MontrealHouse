function FieldLabel({ children, className, htmlFor, id, isFormField }) {
  if (!isFormField) {
    return (
      <span id={id} className={className}>
        {children}
      </span>
    );
  }

  return (
    <label id={id} htmlFor={htmlFor} className={className}>
      {children}
    </label>
  );
}

export { FieldLabel };
