import { Fragment } from 'react';

import { Link } from '@/lib/i18n/navigation';
import { isExternalHref } from '@/lib/validation/rich-text/rich-text-href-policy';

const EXTERNAL_LINK_REL = 'noopener';
const LINK_CLASS =
  'underline decoration-1 underline-offset-3 hover:decoration-2';

const groupByHref = nodes => {
  const groups = [];

  for (const node of nodes) {
    const lastGroup = groups.at(-1);

    if (lastGroup && lastGroup.href === node.href) {
      lastGroup.nodes.push(node);
    } else {
      groups.push({ href: node.href, nodes: [node] });
    }
  }

  return groups;
};

function renderText(node, index) {
  if (node.bold) {
    return <strong key={index}>{node.text}</strong>;
  }

  return <Fragment key={index}>{node.text}</Fragment>;
}

function renderGroup(group, index) {
  const content = group.nodes.map(renderText);

  if (!group.href) {
    return <Fragment key={index}>{content}</Fragment>;
  }

  if (isExternalHref(group.href)) {
    return (
      <a
        key={index}
        href={group.href}
        rel={EXTERNAL_LINK_REL}
        className={LINK_CLASS}
      >
        {content}
      </a>
    );
  }

  return (
    <Link key={index} href={group.href} className={LINK_CLASS}>
      {content}
    </Link>
  );
}

function RichTextInline({ nodes }) {
  return groupByHref(nodes).map(renderGroup);
}

export { RichTextInline };
