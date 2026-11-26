export type PolicySection = {
  heading: string;
  body: string[];
};

export type PolicyContent = {
  slug: string;
  title: string;
  summary: string;
  sections: PolicySection[];
};

export const policies: Record<string, PolicyContent> = {
  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy',
    summary:
      'How we collect, use, and protect the information you share when using our website and services.',
    sections: [
      {
        heading: 'Information we collect',
        body: [
          'When you contact us through WhatsApp to enquire about or place an order, we receive the information you choose to share, such as your name, phone number, delivery address, and product requirements.',
          'If you submit a technical drawing, reference image, or other file through our website, we may process the uploaded file and related information so our team can review your requirements.',
          'The website may also collect usage information, such as pages viewed and general interactions, to help us understand and improve the website experience.',
        ],
      },
      {
        heading: 'How we use your information',
        body: [
          'To respond to product enquiries and confirm order requirements.',
          'To review technical specifications, drawings, and custom component requests.',
          'To coordinate order processing, manufacturing where applicable, and delivery.',
          'To provide customer support and respond to questions.',
          'To maintain and improve our website and services.',
        ],
      },
      {
        heading: 'Technical drawings and uploaded files',
        body: [
          'Files submitted through the website are used to understand and review your component requirements.',
          'Please do not upload confidential, sensitive, or proprietary technical information unless you are authorised to share it with us.',
          'Uploaded files may be processed by our website service providers as necessary to support the upload and enquiry process.',
        ],
      },
      {
        heading: 'Third-party services',
        body: [
          'We may use third-party services such as Cloudinary to store and manage images or uploaded files, and WhatsApp to communicate with customers.',
          'These services may process information in accordance with their own privacy policies and terms.',
          'We do not sell your personal information.',
        ],
      },
      {
        heading: 'Contact',
        body: [
          'If you have questions about this Privacy Policy or how your information is handled, please contact us through the Contact page.',
        ],
      },
    ],
  },

  terms: {
    slug: 'terms',
    title: 'Terms of Service',
    summary:
      'The terms that apply when you use our website, submit an enquiry, or place an order.',
    sections: [
      {
        heading: 'Product information',
        body: [
          'Product descriptions, images, specifications, and availability information are provided to help customers understand the components listed on the website.',
          'Technical specifications and product availability should be confirmed with our team before placing an order.',
          'Product images and descriptions are for reference. The actual supplied product may vary where specifications, manufacturer, or product configuration differ.',
        ],
      },
      {
        heading: 'Enquiries and orders',
        body: [
          'Adding a product to your cart and continuing to WhatsApp creates an enquiry, not a confirmed order.',
          'An order is confirmed only after our team has reviewed and agreed upon the product requirements, availability, specifications, final pricing, and delivery details.',
          'Prices displayed on the website, where available, may be indicative and should be confirmed before payment.',
        ],
      },
      {
        heading: 'Payment',
        body: [
          'Payment arrangements are discussed during order confirmation.',
          'Do not treat an enquiry submitted through the website or WhatsApp as confirmation that payment has been received or that an order has been accepted.',
        ],
      },
      {
        heading: 'Custom-manufactured components',
        body: [
          'Customers submitting custom component requirements must ensure that the dimensions, materials, tolerances, drawings, and other technical information they provide are accurate to the best of their knowledge.',
          'Any drawings, designs, or technical files submitted must be owned by the customer or shared with the permission of the relevant rights holder.',
          'Manufacturing should proceed only after the relevant technical requirements and specifications have been reviewed and confirmed.',
        ],
      },
      {
        heading: 'Changes to these terms',
        body: [
          'We may update these Terms of Service from time to time. The latest version will be published on this website.',
        ],
      },
    ],
  },

  shipping: {
    slug: 'shipping',
    title: 'Shipping Policy',
    summary:
      'Information about order processing, dispatch, and delivery of hardware components.',
    sections: [
      {
        heading: 'Order processing',
        body: [
          'Orders are processed after the product requirements, availability, pricing, and other order details have been confirmed.',
          'Processing time may depend on product availability, order quantity, supplier lead times, and whether custom manufacturing is required.',
        ],
      },
      {
        heading: 'Delivery timelines',
        body: [
          'Delivery timelines depend on the products ordered, destination, availability, and order requirements.',
          'For custom-manufactured components, additional time may be required for technical review and production.',
          'Our team will communicate the estimated delivery timeline during order confirmation.',
        ],
      },
      {
        heading: 'Shipping coverage',
        body: [
          'Shipping availability and delivery options are confirmed based on the order and delivery destination.',
          'Please share your delivery location with our team when requesting a quotation.',
        ],
      },
      {
        heading: 'Tracking and delivery updates',
        body: [
          'Where tracking information is available, our team will share the relevant dispatch and delivery details with you.',
        ],
      },
    ],
  },

  returns: {
    slug: 'returns',
    title: 'Returns Policy',
    summary:
      'Information about reporting damaged, defective, or incorrect hardware products.',
    sections: [
      {
        heading: 'Damaged, defective, or incorrect products',
        body: [
          'If you receive a damaged, defective, or incorrect product, contact our team with your order reference and a description of the issue.',
          'Please provide clear photographs of the product and its packaging where applicable so that the issue can be reviewed.',
          'Return or replacement requests will be assessed based on the product supplied and the nature of the issue.',
        ],
      },
      {
        heading: 'Custom-manufactured components',
        body: [
          'Custom-manufactured components are produced according to the requirements and specifications confirmed during the order process.',
          'If a custom component is defective or does not match the specifications agreed upon for the order, contact our team so the issue can be reviewed.',
          'Changes in requirements after production has started may not be eligible for a return or replacement.',
        ],
      },
      {
        heading: 'How to request a return',
        body: [
          'Contact us through WhatsApp or the Contact page with your order reference, details of the issue, and supporting photographs where applicable.',
          'Our team will review the request and communicate the next steps.',
        ],
      },
    ],
  },

  refunds: {
    slug: 'refunds',
    title: 'Refunds Policy',
    summary:
      'How refund requests are reviewed and processed for eligible orders.',
    sections: [
      {
        heading: 'Refund eligibility',
        body: [
          'Refund requests are reviewed based on the order status, payment status, and the circumstances of the request.',
          'Where an order is cancelled before processing or production begins, our team will review the applicable refund options.',
          'Products that are damaged, defective, or incorrect will be reviewed according to our Returns Policy.',
        ],
      },
      {
        heading: 'Custom-manufactured components',
        body: [
          'Custom-manufactured components are prepared according to the specifications confirmed by the customer.',
          'Refund requests for custom components are assessed based on the agreed specifications, production status, and nature of the issue.',
        ],
      },
      {
        heading: 'Refund processing',
        body: [
          'If a refund is approved, our team will communicate the refund amount and expected processing details.',
          'The time taken for the refund to appear may depend on the original payment method and the relevant payment provider or financial institution.',
        ],
      },
    ],
  },

  cancellation: {
    slug: 'cancellation',
    title: 'Cancellation Policy',
    summary:
      'Information about cancelling an order after its requirements have been confirmed.',
    sections: [
      {
        heading: 'Cancellation requests',
        body: [
          'If you need to cancel an order, contact our team as soon as possible with your order reference.',
          'Cancellation requests are reviewed based on the current order status and whether processing, procurement, or production has started.',
        ],
      },
      {
        heading: 'Before processing or production',
        body: [
          'Orders may be eligible for cancellation before processing, procurement, or production begins. Please contact our team to confirm the status of your order.',
        ],
      },
      {
        heading: 'After processing or production has started',
        body: [
          'Once an order has entered procurement, processing, or manufacturing, cancellation may not be possible or may involve costs already incurred.',
          'Custom-manufactured components may be subject to additional cancellation conditions because they are prepared according to specific customer requirements.',
        ],
      },
    ],
  },

  'custom-design-policy': {
    slug: 'custom-design-policy',
    title: 'Custom Component & Technical Drawing Policy',
    summary:
      'The requirements and responsibilities that apply when submitting technical drawings or requesting custom-manufactured components.',
    sections: [
      {
        heading: 'Customer responsibility',
        body: [
          'Customers submitting custom component enquiries are responsible for providing accurate requirements and technical information to the best of their knowledge.',
          'This may include component dimensions, material requirements, tolerances, drawings, operating conditions, and intended applications.',
          'Customers must own the rights to submitted drawings and designs or have permission from the relevant rights holder to share them.',
        ],
      },
      {
        heading: 'Technical review',
        body: [
          'Submitted drawings and specifications may be reviewed by our team to understand the requested component and assess the requirements.',
          'Submitting an enquiry does not automatically mean that a component can be manufactured or supplied.',
          'Manufacturing or supply should proceed only after the relevant technical requirements, feasibility, availability, and commercial terms have been confirmed.',
        ],
      },
      {
        heading: 'Changes to specifications',
        body: [
          'Customers should review and confirm all dimensions, materials, tolerances, and other technical requirements before production begins.',
          'Changes requested after confirmation may affect pricing, production timelines, or the feasibility of the order.',
        ],
      },
      {
        heading: 'Confidential information',
        body: [
          'Please do not submit confidential, proprietary, or sensitive technical information unless you are authorised to share it.',
          'If your enquiry involves confidential drawings or intellectual property, contact our team to discuss appropriate arrangements before submitting the files.',
        ],
      },
    ],
  },
};