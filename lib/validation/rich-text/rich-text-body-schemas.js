import { z } from 'zod';

import { RichTextBlockType } from './rich-text-block-type.js';
import { RichTextHeadingLevel } from './rich-text-heading-level.js';
import { isAllowedHref } from './rich-text-href-policy.js';

const BodyErrorKey = {
  INVALID: 'fields.bodyInvalid',
  REQUIRED_TO_PUBLISH: 'fields.bodyRequiredToPublish',
};

const hasText = node => node.text.trim() !== '';

const trimNodeEdges = (node, index, nodes) => {
  const isFirst = index === 0;
  const isLast = index === nodes.length - 1;
  const startTrimmed = isFirst ? node.text.trimStart() : node.text;

  return { ...node, text: isLast ? startTrimmed.trimEnd() : startTrimmed };
};

const hasSameMarks = (first, second) =>
  first.bold === second.bold && first.href === second.href;

const joinSameMarks = nodes => {
  const joined = [];

  for (const node of nodes) {
    const last = joined.at(-1);

    if (last && hasSameMarks(last, node)) {
      joined[joined.length - 1] = { ...last, text: `${last.text}${node.text}` };
    } else {
      joined.push(node);
    }
  }

  return joined;
};

const toCanonicalNodes = nodes => {
  const firstIndex = nodes.findIndex(hasText);

  if (firstIndex === -1) {
    return [];
  }

  const lastIndex = nodes.findLastIndex(hasText);

  return joinSameMarks(
    nodes
      .slice(firstIndex, lastIndex + 1)
      .map(trimNodeEdges)
      .filter(node => node.text !== '')
  );
};

const toCanonicalTextBlock = block => {
  const children = toCanonicalNodes(block.children);

  return children.length === 0 ? null : { ...block, children };
};

const toCanonicalList = list => {
  const items = list.items
    .map(toCanonicalNodes)
    .filter(nodes => nodes.length > 0);

  return items.length === 0 ? null : { ...list, items };
};

const attributionSchema = z
  .string()
  .trim()
  .nullish()
  .transform(value => value || null);

const hrefSchema = z.string().refine(isAllowedHref);

const textNodeSchema = z.strictObject({
  text: z.string(),
  bold: z.literal(true).optional(),
  href: hrefSchema.optional(),
});

const paragraphSchema = z
  .strictObject({
    type: z.literal(RichTextBlockType.PARAGRAPH),
    children: z.array(textNodeSchema),
  })
  .transform(toCanonicalTextBlock);

const headingSchema = z
  .strictObject({
    type: z.literal(RichTextBlockType.HEADING),
    level: z.literal(Object.values(RichTextHeadingLevel)),
    children: z.array(textNodeSchema),
  })
  .transform(toCanonicalTextBlock);

const listSchema = z
  .strictObject({
    type: z.literal(RichTextBlockType.LIST),
    isOrdered: z.boolean(),
    items: z.array(z.array(textNodeSchema)),
  })
  .transform(toCanonicalList);

const quoteSchema = z
  .strictObject({
    type: z.literal(RichTextBlockType.QUOTE),
    children: z.array(textNodeSchema),
    attribution: attributionSchema,
  })
  .transform(toCanonicalTextBlock);

const richTextBodySchema = z
  .array(
    z.discriminatedUnion('type', [
      paragraphSchema,
      headingSchema,
      listSchema,
      quoteSchema,
    ])
  )
  .transform(blocks => blocks.filter(block => block !== null));

const parseBodyJson = json => {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
};

const toStoredBody = (json, context) => {
  const result = richTextBodySchema.safeParse(parseBodyJson(json));

  if (!result.success) {
    context.addIssue({ code: 'custom', message: BodyErrorKey.INVALID });

    return z.NEVER;
  }

  return result.data.length === 0 ? null : result.data;
};

const richTextBodyFormSchema = z
  .string({ error: BodyErrorKey.INVALID })
  .nullish()
  .transform((json, context) => (json ? toStoredBody(json, context) : null));

const toBodyBlocks = body =>
  typeof body === 'string' ? (parseBodyJson(body) ?? []) : (body ?? []);

const toPublishableBody = (blocks, context) => {
  const result = richTextBodySchema.safeParse(blocks);

  if (!result.success) {
    context.addIssue({ code: 'custom', message: BodyErrorKey.INVALID });

    return z.NEVER;
  }

  if (result.data.length === 0) {
    context.addIssue({
      code: 'custom',
      message: BodyErrorKey.REQUIRED_TO_PUBLISH,
    });

    return z.NEVER;
  }

  return result.data;
};

const richTextBodyPublishSchema = z.preprocess(
  toBodyBlocks,
  z.unknown().transform(toPublishableBody)
);

export {
  richTextBodyFormSchema,
  richTextBodyPublishSchema,
  richTextBodySchema,
};
