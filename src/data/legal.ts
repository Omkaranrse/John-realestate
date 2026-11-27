export interface LegalSection {
  title: string;
  items: string[];
}

export const privacyPolicyData = {
  title: "Privacy Policy",
  effectiveDate: "04 September 2025",
  intro:
    "At John Real Estate, we are committed to protecting your privacy and ensuring that your personal information is handled responsibly. This Privacy Policy explains how we collect, use, and safeguard your information when you interact with our website [www.johnrealestate.in] and services.",
  sections: [
    {
      title: "1. Information We Collect",
      items: [
        "Personal Information: Name, phone number, email, address, identity details, property ownership documents (if applicable).",
        "Transaction Information: Property preferences, inquiries, site visits, bookings, payments, and agreements.",
        "Technical Data: IP address, browser type, device information, cookies, and usage statistics.",
      ],
    },
    {
      title: "2. How We Use Your Information",
      items: [
        "To assist you with property buying, selling, renting, and investment needs.",
        "To provide legal and compliance support for transactions.",
        "To send updates on new projects, offers, or newsletters (with your consent).",
        "To maintain internal records, CRM updates, and regulatory compliance.",
      ],
    },
    {
      title: "3. Data Sharing & Disclosure",
      items: [
        "We do not sell your data.",
        "Information may be shared with developers, banks, and legal entities strictly for property transactions.",
        "We may disclose information if required under MahaRERA regulations, tax laws, or legal proceedings.",
      ],
    },
    {
      title: "4. Data Security",
      items: [
        "We take reasonable measures to protect your data from unauthorized access, alteration, or misuse.",
      ],
    },
    {
      title: "5. Your Rights",
      items: [
        "Request access or correction of your data.",
        "Opt out of promotional communications.",
        "Request deletion of your personal information, subject to legal obligations.",
      ],
    },
    {
      title: "6. Cookies",
      items: [
        "Our website uses cookies to improve browsing experience. You may disable cookies in your browser settings.",
      ],
    },
    {
      title: "7. Third-Party Links",
      items: [
        "We may link to developer websites or external portals. We are not responsible for their privacy practices.",
      ],
    },
    {
      title: "8. Contact Us",
      items: [
        "For privacy concerns, please contact:",
        "John Real Estate — Email: info@johnrealestate.in | Phone: +91 9820148755",
      ],
    },
  ] as LegalSection[],
};

export const termsAndConditionsData = {
  title: "Terms and Conditions",
  effectiveDate: "04 September 2025",
  intro:
    "Welcome to John Real Estate. By accessing our website and services, you agree to comply with the following terms:",
  sections: [
    {
      title: "1. General Terms",
      items: [
        "John Real Estate is a MahaRERA Registered Real Estate Consultant (Reg. No: A51700001835), providing advisory, brokerage, and compliance support.",
        "All content, images, and project details on this site are for informational purposes only and subject to change by developers or authorities.",
      ],
    },
    {
      title: "2. Services",
      items: [
        "We assist in buying, selling, renting, resale, and NRI transactions.",
        "Professional service fees are payable as per agreed terms before final registration/handover.",
        "Legal, taxation, and financing services may involve third-party professionals.",
      ],
    },
    {
      title: "3. Disclaimer",
      items: [
        "Project information is sourced from developers, MahaRERA, and public sources.",
        "We are not liable for changes in project plans, pricing, possession dates, or amenities announced by developers.",
        "Visitors should independently verify project details before making investment decisions.",
      ],
    },
    {
      title: "4. Logos, Trademarks & Brand Names",
      items: [
        "All logos, trademarks, brand names, and project names mentioned on this website belong to their respective owners.",
        "John Real Estate has no ownership rights over them.",
        "Such references are used strictly for informational and educational purposes only.",
      ],
    },
    {
      title: "5. User Responsibilities",
      items: [
        "Provide accurate information during inquiries and transactions.",
        "Use the website lawfully and refrain from unauthorized use, copying, or distribution of content.",
      ],
    },
    {
      title: "6. Limitation of Liability",
      items: [
        "John Real Estate acts solely as a real estate consultant and facilitator. We are not responsible for:",
        "Any financial loss, damages, disputes, or defaults arising between buyers, sellers, developers, or third parties.",
        "Variations in property pricing, possession timelines, project specifications, or commitments made by developers.",
        "Market risks, economic conditions, or changes in government regulations, taxes, or policies affecting real estate transactions.",
        "No Guarantee of Returns: While we may share market insights and investment perspectives, John Real Estate does not guarantee rental income, capital appreciation, or financial returns on any property investment.",
      ],
    },
    {
      title: "7. Intellectual Property",
      items: [
        "Website content, branding, and materials are owned by John Real Estate and may not be copied without permission.",
      ],
    },
    {
      title: "8. Governing Law",
      items: [
        "These terms are governed by Indian laws. Any disputes will fall under the jurisdiction of Thane, Maharashtra courts.",
      ],
    },
    {
      title: "9. Changes",
      items: [
        "We may update these terms and policies periodically. Continued use of our services implies acceptance of revised terms.",
      ],
    },
  ] as LegalSection[],
};
