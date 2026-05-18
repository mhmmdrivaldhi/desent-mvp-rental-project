export interface Product {
  id: string;
  name: string;
  category: 'desks' | 'chairs' | 'monitors' | 'lighting' | 'accessories';
  image: string; 
  monthlyPrice: number;
  description: string;
  features?: string[];
  colors?: { name: string; hex: string }[]; 
}

export interface BillingInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  paymentMethod: 'card' | 'bank_transfer' | 'e_wallet';
}

export interface WorkspaceStore {
  selectedDesk: Product;
  selectedChair: Product;
  selectedMonitor: Product | null;
  selectedLighting: Product | null;
  selectedPlant: Product | null;
  selectedAccessories: Product[];
  selectedDeskColor: string; 
  selectedChairColor: string; 
  rentalDuration: number; 
  quantity: number;
  step: 'configurator' | 'checkout' | 'success';
  billingInfo: BillingInfo;
  selectProduct: (product: Product) => void;
  deselectProduct: (category: 'monitors' | 'lighting' | 'accessories', productId?: string) => void;
  setDeskColor: (color: string) => void;
  setChairColor: (color: string) => void;
  setRentalDuration: (months: number) => void;
  setQuantity: (qty: number) => void;
  setStep: (step: 'configurator' | 'checkout' | 'success') => void;
  updateBillingInfo: (info: Partial<BillingInfo>) => void;
  resetWorkspace: () => void;
}
