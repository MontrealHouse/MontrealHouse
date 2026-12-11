const setHiddenFieldValue = (field, value) => {
  if (!field) {
    return;
  }

  field.value = value;
  field.dispatchEvent(new Event('input', { bubbles: true }));
  field.dispatchEvent(new Event('change', { bubbles: true }));
};

export { setHiddenFieldValue };
