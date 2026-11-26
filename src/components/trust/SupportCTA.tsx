import { MessageCircle } from 'lucide-react';
import { buttonClasses } from '@/components/common/Button';
import { siteConfig } from '@/config/site';

export function SupportCTA() {
  const phone = siteConfig.contact.whatsappNumber;

  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(
    'Hello, I need assistance with a hardware component enquiry.'
  )}`;

  return (
    <div className="rounded-2xl bg-gray-50 p-6 text-center">
      <MessageCircle className="mx-auto mb-3 h-8 w-8 text-orange-600" />

      <h3 className="mb-2 text-lg font-semibold">
        Need Help?
      </h3>

      <p className="mb-4 text-sm text-gray-600">
        Have questions about product specifications, availability, or
        custom components? Our team is here to help.
      </p>

      <a
        className={buttonClasses()}
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Contact Us
      </a>
    </div>
  );
}