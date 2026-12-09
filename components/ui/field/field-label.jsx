function FieldLabel({ children, htmlFor, id, isFormField }) {
  if (!isFormField) {
    return <span id={id}>{children}</span>;
  }

  return (
    <label id={id} htmlFor={htmlFor}>
      {children}
    </label>
  );
}

export { FieldLabel };
