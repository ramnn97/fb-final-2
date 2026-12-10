type PolicySection = {
  heading: string;
  blocks: readonly (string | readonly string[])[];
};

export const privacyPolicy: {
  effectiveDate: string;
  displayDate: string;
  sections: readonly PolicySection[];
} = {
  effectiveDate: "2026-12-10",
  displayDate: "10 December 2026",
  sections: [
    {
      heading: "1. Introduction",
      blocks: [
        "Facebuilds LLP (“Facebuilds”, “we”, “our”, or “us”) respects your privacy and is committed to protecting your personal information.",
        "This Privacy Policy explains how we collect, use, process, store and protect personal information when you visit our website, www.facebuilds.com, communicate with us or enquire about our services.",
      ],
    },
    {
      heading: "2. Information We Collect",
      blocks: [
        "Depending on your interaction with us, we may collect the following information:",
        [
          "Full name",
          "Email address",
          "Phone number",
          "Business or professional information",
          "Service requirements and enquiry details",
          "Information voluntarily provided through forms or communications",
          "Technical information such as IP address, browser type and device information",
        ],
      ],
    },
    {
      heading: "3. How We Use Your Information",
      blocks: [
        "We may use your personal information to:",
        [
          "Respond to enquiries and service requests.",
          "Provide personal branding, content creation and digital marketing services.",
          "Communicate regarding projects, consultations and business opportunities.",
          "Maintain and improve website functionality.",
          "Protect our website against misuse and security threats.",
          "Comply with applicable legal and regulatory obligations.",
        ],
      ],
    },
    {
      heading: "4. Consent and Lawful Processing",
      blocks: [
        "We process personal information for specified and legitimate purposes, based on consent or other grounds permitted under applicable law.",
        "Where processing is based on consent, you may withdraw your consent by contacting us.",
        "Withdrawal of consent does not affect the lawfulness of processing carried out before such withdrawal.",
      ],
    },
    {
      heading: "5. Cookies and Website Technologies",
      blocks: [
        "Our website may use essential cookies and similar technologies to support website functionality, security and user experience.",
        "Where required by applicable law, we will obtain appropriate consent before using non-essential tracking technologies.",
        "Users may manage cookie preferences through their browser settings.",
      ],
    },
    {
      heading: "6. Sharing of Personal Information",
      blocks: [
        "We may share personal information with authorised service providers, hosting partners, technology providers and professional advisers where necessary to operate our business or deliver our services.",
        "Information may also be disclosed when required by law or competent regulatory authorities.",
        "We do not sell personal information.",
      ],
    },
    {
      heading: "7. Data Storage and Retention",
      blocks: [
        "Personal information is retained only for as long as reasonably necessary to fulfil the purposes for which it was collected, maintain legitimate business records or comply with applicable legal obligations.",
        "When information is no longer required, we take reasonable steps to securely delete or anonymise it.",
      ],
    },
    {
      heading: "8. Data Security",
      blocks: [
        "Facebuilds LLP takes reasonable technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration, loss or misuse.",
        "However, no method of electronic transmission or storage can guarantee absolute security.",
      ],
    },
    {
      heading: "9. Your Privacy Rights",
      blocks: [
        "Subject to applicable law, individuals may have the right to:",
        [
          "Access information about their personal data and its processing.",
          "Request correction or updating of inaccurate information.",
          "Request erasure of personal information.",
          "Withdraw consent.",
          "Seek grievance redressal.",
          "Nominate another individual to exercise applicable rights on their behalf in the circumstances permitted by law.",
        ],
        "Requests may be submitted using the contact details provided in this Privacy Policy.",
      ],
    },
    {
      heading: "10. Third-Party Websites",
      blocks: [
        "Our website may contain links to third-party websites, social media platforms and external services.",
        "Facebuilds LLP is not responsible for the privacy practices of independent third-party websites. Users are encouraged to review their respective privacy policies.",
      ],
    },
    {
      heading: "11. Children's Privacy",
      blocks: [
        "Our website and services are primarily intended for adults and businesses.",
        "Where processing of children's personal data is necessary, we will comply with applicable legal requirements, including parental or lawful guardian consent where required.",
      ],
    },
    {
      heading: "12. Compliance with Applicable Laws",
      blocks: [
        "Facebuilds LLP is committed to handling personal information in accordance with applicable Indian data protection and privacy laws, including the Digital Personal Data Protection Act, 2023, and applicable rules and provisions as they come into force.",
      ],
    },
    {
      heading: "13. Changes to This Privacy Policy",
      blocks: [
        "We may update this Privacy Policy periodically to reflect changes in our business practices, technology or legal obligations.",
        "The updated version will be published on our website with the revised effective date. Additional notice or consent will be provided where required by law.",
      ],
    },
    {
      heading: "14. Grievance Redressal and Contact Information",
      blocks: [
        "For questions, concerns, privacy-related requests or grievances, please contact:",
        "Facebuilds LLP",
        "LLPIN: ACY-3654",
        "Office No. 801, Solitaire Business Hub, Balewadi High Street, Baner Gaon, Pune, Maharashtra – 411045, India.",
        "Email: growth@facebuilds.com",
        "Phone: +91 70300 30155",
        "Business Hours: Monday to Saturday, 9:30 AM to 6:30 PM",
        "Website: https://www.facebuilds.com",
        "Privacy-related requests will be addressed in accordance with applicable legal requirements.",
      ],
    },
  ],
};
