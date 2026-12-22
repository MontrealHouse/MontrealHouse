import 'server-only';

import { getTranslations } from 'next-intl/server';

import { escapeHtml } from '@/lib/helpers/escape-html';
import { defaultLocale, locales } from '@/lib/i18n/locales';
import {
  CALL_TIME_OPTIONS,
  INTEREST_OPTIONS,
  LEAD_FORM_MESSAGES_NAMESPACE,
  PURPOSE_OPTIONS,
} from '@/lib/validation/leads/lead-options';

const MAIL_MESSAGES_NAMESPACE = 'LeadMail';
const KYIV_TIME_ZONE = 'Europe/Kyiv';
const IDEMPOTENCY_HEADER = 'Resend-Idempotency-Key';
const IDEMPOTENCY_PREFIX = 'lead-mail/';
const NAME_SEPARATOR = ' ';
const HEADER_NOISE = /\p{Cc}+/gu;
const PHONE_LINK_PREFIX = 'tel:';

const MailColor = {
  BACKGROUND: '#eaeaea',
  CARD: '#ffffff',
  TEXT: '#392526',
  MUTED: '#7a4d4d',
  LINE: '#d8c2c1',
  ACCENT: '#ba503e',
};

const FONT_STACK = '-apple-system,Segoe UI,Roboto,Arial,sans-serif';

const HtmlStyle = {
  BODY: `margin:0;padding:24px 16px;background:${MailColor.BACKGROUND};font-family:${FONT_STACK};color:${MailColor.TEXT};`,
  CARD: `width:100%;max-width:600px;margin:0 auto;background:${MailColor.CARD};border-collapse:collapse;border-top:4px solid ${MailColor.ACCENT};`,
  TITLE: 'padding:20px 24px 8px;font-size:18px;font-weight:700;',
  LABEL: `padding:8px 24px;width:38%;vertical-align:top;font-size:14px;color:${MailColor.MUTED};border-top:1px solid ${MailColor.LINE};`,
  VALUE: `padding:8px 24px;vertical-align:top;font-size:14px;border-top:1px solid ${MailColor.LINE};`,
  SYSTEM_LABEL: `padding:6px 24px;width:38%;vertical-align:top;font-size:12px;color:${MailColor.MUTED};`,
  SYSTEM_VALUE: `padding:6px 24px;vertical-align:top;font-size:12px;color:${MailColor.MUTED};`,
  GAP: `padding:8px 24px;border-top:1px solid ${MailColor.LINE};`,
  FOOTER: `padding:16px 24px 20px;font-size:12px;color:${MailColor.MUTED};`,
  LINK: `color:${MailColor.ACCENT};`,
};

const UTM_COLUMNS = [
  ['utm_source', 'utmSource'],
  ['utm_medium', 'utmMedium'],
  ['utm_campaign', 'utmCampaign'],
  ['utm_content', 'utmContent'],
  ['utm_term', 'utmTerm'],
];

const defaultSite = locales.find(({ code }) => code === defaultLocale);

const receivedAtFormat = new Intl.DateTimeFormat(
  defaultSite.siteDate.formatLocale,
  { dateStyle: 'medium', timeStyle: 'short', timeZone: KYIV_TIME_ZONE }
);

const findOptionKey = (options, value) =>
  options.find(option => option.value === value)?.labelKey;

const toLanguage = code =>
  locales.find(locale => locale.code === code)?.label ?? code;

const toFullName = lead =>
  [lead.firstName, lead.lastName].filter(Boolean).join(NAME_SEPARATOR);

const toHeaderText = value => String(value).replace(HEADER_NOISE, '');

const toRow = (label, value, href = null) =>
  value ? [{ label, value, href }] : [];

const toFieldLines = (lead, form) => {
  const toChoice = (options, value) => {
    const key = findOptionKey(options, value);

    return key ? form(key) : null;
  };

  return [
    ...toRow(form('firstName'), lead.firstName),
    ...toRow(form('lastName'), lead.lastName),
    ...toRow(form('phone'), lead.phone, `${PHONE_LINK_PREFIX}${lead.phone}`),
    ...toRow(
      form('callTime.label'),
      toChoice(CALL_TIME_OPTIONS, lead.callTime)
    ),
    ...toRow(form('purpose.label'), toChoice(PURPOSE_OPTIONS, lead.purpose)),
    ...toRow(form('interest.label'), toChoice(INTEREST_OPTIONS, lead.interest)),
  ];
};

const toSystemLines = (lead, form, mail) => [
  ...toRow(mail('system.lead'), lead.id),
  ...toRow(
    mail('system.receivedAt'),
    mail('system.receivedAtValue', {
      time: receivedAtFormat.format(lead.createdAt),
    })
  ),
  ...toRow(form('page'), lead.pageUrl),
  ...toRow(mail('system.language'), toLanguage(lead.locale)),
  ...UTM_COLUMNS.flatMap(([key, column]) =>
    toRow(mail(`tracking.${key}`), lead[column])
  ),
];

const toTextLine = ({ label, value }) => `${label}: ${value}`;

const toPlainText = ({ title, lines, systemLines, footer }) =>
  [
    title,
    '',
    ...lines.map(toTextLine),
    '',
    ...systemLines.map(toTextLine),
    '',
    footer,
    '',
  ].join('\n');

const toCell = ({ value, href }) =>
  href
    ? `<a href="${escapeHtml(href)}" style="${HtmlStyle.LINK}">${escapeHtml(value)}</a>`
    : escapeHtml(value);

const toHtmlRow =
  (labelStyle, valueStyle) =>
  ({ label, value, href }) =>
    `<tr><td style="${labelStyle}">${escapeHtml(label)}</td><td style="${valueStyle}">${toCell({ value, href })}</td></tr>`;

const toHtml = ({ title, lines, systemLines, footer }) =>
  [
    `<body style="${HtmlStyle.BODY}">`,
    `<table role="presentation" style="${HtmlStyle.CARD}">`,
    `<tr><td colspan="2" style="${HtmlStyle.TITLE}">${escapeHtml(title)}</td></tr>`,
    ...lines.map(toHtmlRow(HtmlStyle.LABEL, HtmlStyle.VALUE)),
    `<tr><td colspan="2" style="${HtmlStyle.GAP}"></td></tr>`,
    ...systemLines.map(
      toHtmlRow(HtmlStyle.SYSTEM_LABEL, HtmlStyle.SYSTEM_VALUE)
    ),
    `<tr><td colspan="2" style="${HtmlStyle.FOOTER}">${escapeHtml(footer)}</td></tr>`,
    '</table>',
    '</body>',
  ].join('\n');

const toMessageId = (id, from) => `<${id}@${from.split('@').pop()}>`;

const toLeadMessage = async (lead, { from, to }) => {
  const form = await getTranslations({
    locale: defaultLocale,
    namespace: LEAD_FORM_MESSAGES_NAMESPACE,
  });
  const mail = await getTranslations({
    locale: defaultLocale,
    namespace: MAIL_MESSAGES_NAMESPACE,
  });
  const interestKey = findOptionKey(INTEREST_OPTIONS, lead.interest);
  const interest = interestKey ? form(interestKey) : '';
  const senderName = mail('senderName');
  const content = {
    title: mail('title', { interest }),
    lines: toFieldLines(lead, form),
    systemLines: toSystemLines(lead, form, mail),
    footer: mail('footer'),
  };

  return {
    messageId: toMessageId(lead.id, from),
    date: lead.createdAt,
    from: { name: senderName, address: from },
    to,
    subject: toHeaderText(
      mail('subject', { interest, name: toFullName(lead) })
    ),
    headers: { [IDEMPOTENCY_HEADER]: `${IDEMPOTENCY_PREFIX}${lead.id}` },
    text: toPlainText(content),
    html: toHtml(content),
  };
};

export { toLeadMessage };
