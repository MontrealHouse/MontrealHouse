const readTitle = (content, code, titleField) =>
  content?.translations[code]?.[titleField] ?? null;

const resolveDefaultText = ({ text, defaultText, savedDefaultText }) => {
  const isGenerated = text === null || text === savedDefaultText;

  return isGenerated ? defaultText : text;
};

const resolveTitleText = ({ text, content, savedContent, code, titleField }) =>
  resolveDefaultText({
    text,
    defaultText: readTitle(content, code, titleField),
    savedDefaultText: readTitle(savedContent, code, titleField),
  });

export { resolveTitleText };
