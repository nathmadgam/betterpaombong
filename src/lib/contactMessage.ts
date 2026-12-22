import { CONTACT_EMAIL, ISSUES_URL } from '../data/site';

/** What a message is about; `title` opens the subject line. */
export const TOPICS = [
  {
    value: 'correction',
    label: 'Something here is wrong',
    title: 'Correction',
  },
  {
    value: 'missing',
    label: 'A page or detail is missing',
    title: 'Missing information',
  },
  { value: 'help', label: 'I want to help', title: 'Volunteering' },
  { value: 'other', label: 'Something else', title: 'Message' },
];

/** Keeps the filled-in address short enough for GitHub and email apps. */
export const MAX_LENGTH = 1500;

export interface ContactMessage {
  topic: string;
  page: string;
  text: string;
}

function toSubject({ topic, text }: ContactMessage) {
  const title = TOPICS.find(({ value }) => value === topic)?.title;
  const firstLine = text.trim().split('\n')[0];
  const summary =
    firstLine.length > 60 ? `${firstLine.slice(0, 59).trimEnd()}…` : firstLine;
  return `${title}: ${summary}`;
}

function toBody({ page, text }: ContactMessage) {
  return page.trim() ? `${text.trim()}\n\nPage: ${page.trim()}` : text.trim();
}

/** The whole message as plain text, for pasting anywhere. */
export function toPlainText(message: ContactMessage) {
  return `${toSubject(message)}\n\n${toBody(message)}`;
}

/** GitHub's new issue page with the message filled in, not yet posted. */
export function toIssueUrl(message: ContactMessage) {
  const query = new URLSearchParams({
    title: toSubject(message),
    body: toBody(message),
  });
  return `${ISSUES_URL}/new?${query}`;
}

/** An email draft in the visitor's own mail app. */
export function toMailUrl(message: ContactMessage) {
  const subject = encodeURIComponent(toSubject(message));
  const body = encodeURIComponent(toBody(message).replace(/\n/g, '\r\n'));
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}
