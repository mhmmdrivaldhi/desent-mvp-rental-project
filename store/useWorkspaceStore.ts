import { create } from 'zustand';
import { WorkspaceStore, Product, BillingInfo } from '@/types';
import { products } from '@/data/products';

const defaultDesk = products.find(p => p.id === 'desk-ubud-teak')!;
const defaultChair = products.find(p => p.id === 'chair-kuta-mesh')!;

const initialBillingInfo: BillingInfo = {
  name: '',
  email: '',
  phone: '',
  address: '',
  paymentMethod: 'card'
};

export const useWorkspaceStore = create<WorkspaceStore>((set) => ({
  selectedDesk: defaultDesk,
  selectedChair: defaultChair,
  selectedMonitor: null,
  selectedLighting: null,
  selectedPlant: null, 
  selectedAccessories: [],
  
  selectedDeskColor: defaultDesk.colors?.[0].hex || '#8c6239',
  selectedChairColor: defaultChair.colors?.[0].hex || '#1f2022',
  
  rentalDuration: 6, 
  quantity: 1,
  
  step: 'configurator',
  billingInfo: initialBillingInfo,
  
  selectProduct: (product: Product) => set((state) => {
    switch (product.category) {
      case 'desks':
        return { 
          selectedDesk: product,
          selectedDeskColor: product.colors?.[0]?.hex || '#000000'
        };
      case 'chairs':
        return { 
          selectedChair: product,
          selectedChairColor: product.colors?.[0]?.hex || '#000000'
        };
      case 'monitors':
        return { selectedMonitor: product };
      case 'lighting':
        return { selectedLighting: product };
      case 'accessories':
        if (state.selectedAccessories.some(p => p.id === product.id)) {
          return {};
        }
        return { selectedAccessories: [...state.selectedAccessories, product] };
      default:
        return {};
    }
  }),
  
  deselectProduct: (category: 'monitors' | 'lighting' | 'accessories', productId?: string) => set((state) => {
    switch (category) {
      case 'monitors':
        return { selectedMonitor: null };
      case 'lighting':
        return { selectedLighting: null };
      case 'accessories':
        if (!productId) return {};
        return { 
          selectedAccessories: state.selectedAccessories.filter(p => p.id !== productId) 
        };
      default:
        return {};
    }
  }),
  
  setDeskColor: (color: string) => set({ selectedDeskColor: color }),
  setChairColor: (color: string) => set({ selectedChairColor: color }),
  setRentalDuration: (months: number) => set({ rentalDuration: months }),
  setQuantity: (qty: number) => set({ quantity: Math.max(1, qty) }),
  setStep: (step: 'configurator' | 'checkout' | 'success') => set({ step }),
  updateBillingInfo: (info: Partial<BillingInfo>) => set((state) => ({
    billingInfo: { ...state.billingInfo, ...info }
  })),
  
  resetWorkspace: () => set({
    selectedDesk: defaultDesk,
    selectedChair: defaultChair,
    selectedMonitor: null,
    selectedLighting: null,
    selectedAccessories: [],
    selectedDeskColor: defaultDesk.colors?.[0].hex || '#8c6239',
    selectedChairColor: defaultChair.colors?.[0].hex || '#1f2022',
    rentalDuration: 6,
    quantity: 1,
    step: 'configurator',
    billingInfo: initialBillingInfo
  })
}));
