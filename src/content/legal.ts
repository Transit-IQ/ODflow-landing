import type { LegalDocument } from '../types/content';
import { legalPaths, site } from './site';

/**
 * Privacy Policy and Terms of Use.
 *
 * These describe what the site actually does today. If you change any of the
 * following, update the matching section here in the same commit:
 *   - the fields the early-access form collects      → privacy: "Information we collect"
 *   - the services behind it (hosting, email delivery, mail) → privacy: "Who we share it with"
 *   - adding analytics, cookies or any tracking       → privacy: "Cookies and tracking"
 *   - loading anything else from a third party        → privacy: "Information we collect"
 *   - the demo's data source                          → terms: "The interactive demo"
 *
 * Text may contain `[label](href)` links (rendered by components/legal/LegalPage).
 */

const UPDATED = '15 December 2026';

const email = `[${site.email}](mailto:${site.email})`;

export const privacyPolicy: LegalDocument = {
  title: 'Privacy Policy',
  updated: UPDATED,
  intro: `This policy explains what personal information ODflow (“we”, “us”) collects when you visit ${site.url.replace('https://', '')}, use the interactive demo or ask for early access, what we do with it, and the choices you have.`,
  sections: [
    {
      id: 'who-we-are',
      heading: 'Who we are',
      blocks: [
        {
          type: 'p',
          text: `ODflow is a planning tool that helps cities, transport authorities and bus operators plan bus lines around where residents travel. We operate this website and its interactive demo. For any question about this policy, or to exercise any of your rights, write to ${email}.`,
        },
        {
          type: 'p',
          text: 'This policy covers this website and the demo only. Any agreement with a municipality or transit authority is covered by its own terms.',
        },
      ],
    },
    {
      id: 'information-we-collect',
      heading: 'Information we collect',
      blocks: [
        {
          type: 'ul',
          items: [
            'Early-access requests. If you complete the form, we receive what you enter: your name, organization, work email address and, optionally, your role or title. We ask for nothing else, and ask that you do not put sensitive information in the form.',
            'Emails you send us. If you write to us, we keep your message and email address so that we can reply.',
            'Technical data. Like any website, our hosting provider receives your IP address, browser and device type, the pages you request and the time of each request. It is recorded in server logs for security, reliability and abuse prevention.',
            'Fonts. Typefaces are served from our own website, so your browser makes no request to any font service.',
          ],
        },
      ],
    },
    {
      id: 'cookies-and-tracking',
      heading: 'Cookies and tracking',
      blocks: [
        {
          type: 'p',
          text: 'We do not use analytics, advertising cookies, tracking pixels or similar tools. The site does not set cookies or store data in your browser of its own accord, so we do not show a cookie banner. If this changes, we will say so here.',
        },
      ],
    },
    {
      id: 'how-we-use-information',
      heading: 'How we use information',
      blocks: [
        {
          type: 'ul',
          items: [
            'To respond to your early-access request and follow up on the conversation you have started.',
            'To arrange demos and pilot discussions.',
            'To keep the site secure and to prevent spam and abuse, including of the early-access form.',
            'To meet legal obligations and to establish, exercise or defend legal claims.',
          ],
        },
        {
          type: 'p',
          text: 'We do not sell your personal information, share it for advertising, or use it to make automated decisions about you.',
        },
      ],
    },
    {
      id: 'legal-bases',
      heading: 'Legal bases',
      blocks: [
        {
          type: 'p',
          text: 'Where the GDPR or a similar law applies, we rely on: steps taken at your request before entering into a relationship, when we respond to an early-access request; our legitimate interests in running and securing the site and in communicating with people who have contacted us about our work; and compliance with legal obligations. You may object to processing that rests on our legitimate interests at any time.',
        },
      ],
    },
    {
      id: 'who-we-share-it-with',
      heading: 'Who we share it with',
      blocks: [
        {
          type: 'p',
          text: 'We use a small number of service providers to run the site. They process information on our behalf and only for the purposes described in this policy.',
        },
        {
          type: 'ul',
          items: [
            'Our hosting provider hosts the website, runs the function that receives the early-access form, and keeps server logs.',
            'Our email delivery provider sends your early-access request to our inbox.',
            'Our email provider hosts the mailbox that receives those requests and any email you send us.',
          ],
        },
        {
          type: 'p',
          text: 'We may disclose information when the law requires it or to protect our rights, and we may transfer it to a successor if ODflow is reorganised or acquired.',
        },
      ],
    },
    {
      id: 'international-transfers',
      heading: 'International transfers',
      blocks: [
        {
          type: 'p',
          text: 'Our providers operate internationally, including in the United States, so your information may be processed outside the country where you live. Where the law requires it, we rely on safeguards our providers offer, such as standard contractual clauses.',
        },
      ],
    },
    {
      id: 'how-long-we-keep-it',
      heading: 'How long we keep it',
      blocks: [
        {
          type: 'p',
          text: 'We keep early-access requests and correspondence for as long as we need them to respond to you and manage any ongoing conversation, and delete them when they are no longer needed or when you ask us to. Server logs and email delivery logs are kept by our providers for the periods set out in their own policies.',
        },
      ],
    },
    {
      id: 'security',
      heading: 'Security',
      blocks: [
        {
          type: 'p',
          text: 'The site is served over HTTPS and early-access requests travel to our inbox over encrypted connections. We take reasonable steps to protect the information you give us, but no system is perfectly secure, so please avoid sending sensitive information through the form.',
        },
      ],
    },
    {
      id: 'your-rights',
      heading: 'Your rights',
      blocks: [
        {
          type: 'p',
          text: `Depending on where you live, you may have the right to ask what personal information we hold about you, to have it corrected or deleted, to restrict or object to its use, to receive a copy of it, and to complain to your local data protection authority. To exercise any of these rights, email ${email}. We may need to confirm who you are first, and we will reply within the time the law requires.`,
        },
      ],
    },
    {
      id: 'children',
      heading: 'Children',
      blocks: [
        {
          type: 'p',
          text: 'The site is meant for professionals who work in or with municipalities and transit authorities. It is not directed at children and we do not knowingly collect information from them.',
        },
      ],
    },
    {
      id: 'other-sites',
      heading: 'Links to other sites',
      blocks: [
        {
          type: 'p',
          text: 'The site may link to other websites, such as social media profiles. We do not control them and are not responsible for their privacy practices.',
        },
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to this policy',
      blocks: [
        {
          type: 'p',
          text: 'We may update this policy as the site changes. The updated version will be posted here with a new date at the top.',
        },
      ],
    },
    {
      id: 'contact',
      heading: 'Contact',
      blocks: [
        {
          type: 'p',
          text: `Questions or requests about your information: ${email}.`,
        },
      ],
    },
  ],
};

export const termsOfUse: LegalDocument = {
  title: 'Terms of Use',
  updated: UPDATED,
  intro: `These terms govern your use of ${site.url.replace('https://', '')} and its interactive demo (together, the “Site”), operated by ODflow (“we”, “us”). By using the Site you agree to them. If you do not agree, please do not use it.`,
  sections: [
    {
      id: 'about-the-site',
      heading: 'About the Site',
      blocks: [
        {
          type: 'p',
          text: 'The Site introduces ODflow, a planning tool that helps cities, transport authorities and bus operators plan bus lines around where residents travel. It is provided for general information. It is not an offer of services and does not create a contract between you and us.',
        },
      ],
    },
    {
      id: 'interactive-demo',
      heading: 'The interactive demo',
      blocks: [
        {
          type: 'p',
          text: 'The demo is a prototype built on synthetic data, for illustration. The figures, maps, routes and suggestions in it are modelled. They do not come from, and must not be attributed to, any government body, transit operator or municipality. Please do not use the demo’s outputs for planning, funding, operational or safety decisions.',
        },
      ],
    },
    {
      id: 'early-access-requests',
      heading: 'Early-access requests',
      blocks: [
        {
          type: 'p',
          text: 'Submitting the early-access form asks us to get in touch. It does not guarantee access to ODflow or to any pilot, and we may decline or not respond to a request. Any pilot or service will be governed by a separate written agreement. Please give accurate information.',
        },
      ],
    },
    {
      id: 'acceptable-use',
      heading: 'Acceptable use',
      blocks: [
        { type: 'p', text: 'You agree not to:' },
        {
          type: 'ul',
          items: [
            'attempt to gain unauthorised access to the Site, our systems or other people’s data;',
            'interfere with or disrupt the Site, including by sending automated or bulk requests, or spam, through the early-access form;',
            'scrape or copy the Site at scale;',
            'use the Site unlawfully or in a way that infringes anyone’s rights; or',
            'impersonate another person or organisation.',
          ],
        },
      ],
    },
    {
      id: 'intellectual-property',
      heading: 'Intellectual property',
      blocks: [
        {
          type: 'p',
          text: 'The ODflow name and logo, and the content, design and demo on the Site, belong to ODflow or its licensors and are protected by intellectual property laws. You may view the Site and link to it. You may not copy, modify or redistribute its content, or use the ODflow name or logo, without our written permission. Open-source components used to build the Site remain subject to their own licences.',
        },
      ],
    },
    {
      id: 'third-parties',
      heading: 'Third-party services and links',
      blocks: [
        {
          type: 'p',
          text: 'The Site relies on third-party services, listed in our Privacy Policy, and may link to external websites. We do not control them and are not responsible for their content or availability.',
        },
      ],
    },
    {
      id: 'no-warranty',
      heading: 'No warranty',
      blocks: [
        {
          type: 'p',
          text: 'The Site is provided “as is” and “as available”. To the fullest extent permitted by law, we make no warranties, express or implied, about its accuracy, completeness, availability or fitness for a particular purpose, and we may change or withdraw any part of it at any time.',
        },
      ],
    },
    {
      id: 'limitation-of-liability',
      heading: 'Limitation of liability',
      blocks: [
        {
          type: 'p',
          text: 'To the fullest extent permitted by law, ODflow is not liable for any indirect, incidental, special or consequential loss, or for loss of profits, data or goodwill, arising from your use of, or inability to use, the Site. Nothing in these terms limits any liability that cannot be limited by law.',
        },
      ],
    },
    {
      id: 'privacy',
      heading: 'Privacy',
      blocks: [
        {
          type: 'p',
          text: `Our [Privacy Policy](${legalPaths.privacy}) explains how we handle personal information.`,
        },
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to these terms',
      blocks: [
        {
          type: 'p',
          text: 'We may update these terms from time to time. The updated version applies from the date shown at the top, and continuing to use the Site after that date means you accept it.',
        },
      ],
    },
    {
      id: 'contact',
      heading: 'Contact',
      blocks: [{ type: 'p', text: `Questions about these terms: ${email}.` }],
    },
  ],
};
