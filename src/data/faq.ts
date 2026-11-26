export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: 'How do I place an order?',
    answer:
      'Browse our hardware catalogue, select the components you need, and add them to your enquiry cart. Continue to WhatsApp to share your requirements with our team. We will confirm product availability, pricing, specifications, and delivery details before your order is finalised.',
  },
  {
    question: 'Can I request custom-manufactured components?',
    answer:
      'Yes. Use the Custom Components page to submit your component requirements. You can provide details such as the component name, material, dimensions, tolerance, application, and any additional requirements. You can also upload a technical drawing for our team to review.',
  },
  {
    question: 'What file types can I upload?',
    answer:
      'You can upload supported technical drawings and reference files through the Custom Components page. The accepted file types and maximum file size are shown in the upload section.',
  },
  {
    question: 'How is payment handled?',
    answer:
      'Adding products to your cart and continuing to WhatsApp creates an enquiry, not a confirmed order. Our team will first confirm availability, specifications, final pricing, and delivery details. Payment arrangements can then be discussed during order confirmation.',
  },
  {
    question: 'How long does delivery take?',
    answer:
      'Delivery timelines depend on the component, availability, order quantity, and whether custom manufacturing is required. Our team will share an estimated timeline when confirming your requirements.',
  },
  {
    question: 'Can I return or replace a product?',
    answer:
      'If you receive a damaged, defective, or incorrect product, contact our team with your order reference and supporting photos. Return or replacement requests are reviewed according to our Returns and Refunds policies. Custom-manufactured components may have additional conditions.',
  },
  {
    question: 'Can I request technical specifications before ordering?',
    answer:
      'Yes. Contact our team with the component name or product details. Where available, we can help you review technical specifications, dimensions, materials, and application requirements before you place an order.',
  },
  {
    question: 'Do you accept bulk enquiries?',
    answer:
      'You can contact us with your required components, quantities, and technical specifications. Our team will review your requirements and discuss availability and pricing.',
  },
];