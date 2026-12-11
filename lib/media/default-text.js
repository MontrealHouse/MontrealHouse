const resolveDefaultText = ({ text, defaultText, savedDefaultText }) => {
  const isGenerated = text === null || text === savedDefaultText;

  return isGenerated ? defaultText : text;
};

export { resolveDefaultText };
