import { RevealBlock } from './reveal-block';

function Paragraphs({ paragraphKeys, translate }) {
  return paragraphKeys.map(key => (
    <RevealBlock key={key}>{translate(`paragraphs.${key}`)}</RevealBlock>
  ));
}

export { Paragraphs };
