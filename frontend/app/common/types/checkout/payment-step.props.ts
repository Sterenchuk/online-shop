import { PaymentMethod } from "@/app/common/types/payment-method/payment-method.type";

export interface PaymentStepProps {
  savedCards: PaymentMethod[];
  selectedCardId: string | null;
  onSelectCard: (id: string) => void;
  addingCard: boolean;
  onToggleAdding: (val: boolean) => void;
  onSaveCard: () => void;
  onBack: () => void;
  onNext: () => void;
}
