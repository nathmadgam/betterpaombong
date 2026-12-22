import { telHref } from '../data/hotlines';

/** The parts of a Markdown tree that this file reads and writes. */
interface MarkdownNode {
  type: string;
  value?: string;
  url?: string;
  children?: MarkdownNode[];
}

// (044) 761-3199, 0939-402-7467 and 911
const PHONE_NUMBER =
  /\(0\d{1,2}\) \d{3,4}-\d{4}|\b09\d{2}-\d{3}-\d{4}\b|\b911\b/g;

/** "911" can also be part of a name or an amount, so it needs some context. */
const isNumberToCall = (number: string, start: number, text: string) =>
  number !== '911' ||
  text.trim() === '911' ||
  text.slice(0, start).endsWith('call ');

const withPhoneLinks = (text: string): MarkdownNode[] => {
  const nodes: MarkdownNode[] = [];
  let end = 0;
  for (const { 0: number, index } of text.matchAll(PHONE_NUMBER)) {
    if (!isNumberToCall(number, index, text)) continue;
    if (index > end)
      nodes.push({ type: 'text', value: text.slice(end, index) });
    nodes.push({
      type: 'link',
      url: telHref(number),
      children: [{ type: 'text', value: number }],
    });
    end = index + number.length;
  }
  if (end < text.length) nodes.push({ type: 'text', value: text.slice(end) });
  return nodes;
};

const linkNumbersIn = (node: MarkdownNode) => {
  if (!node.children || node.type === 'link') return;
  node.children = node.children.flatMap(child => {
    if (child.type === 'text') return withPhoneLinks(child.value ?? '');
    linkNumbersIn(child);
    return child;
  });
};

/** Remark plugin: phone numbers in a page become links people can tap. */
export default function linkPhoneNumbers() {
  return linkNumbersIn;
}
