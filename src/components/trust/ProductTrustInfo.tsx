import {
  Truck,
  ShieldCheck,
  Headset,
} from 'lucide-react';

import { TrustBadge } from './TrustBadge';

export function ShippingInfo({
  deliveryEstimate,
}: {
  deliveryEstimate?: string;
}) {
  return (
    <TrustBadge
      icon={Truck}
      label="Delivery"
      description={
        deliveryEstimate
          ? `Estimated ${deliveryEstimate}`
          : 'Timeline confirmed during enquiry.'
      }
    />
  );
}

export function ReturnInfo() {
  return (
    <TrustBadge
      icon={Headset}
      label="Technical Support"
      description="Assistance with product compatibility and specifications."
    />
  );
}

export function QualityNote() {
  return (
    <TrustBadge
      icon={ShieldCheck}
      label="Quality Inspection"
      description="Product requirements can be reviewed before dispatch."
    />
  );
}