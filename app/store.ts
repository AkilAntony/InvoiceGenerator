 
import { create } from "zustand";
import {  CustomerStore, Invoice, InvoiceStore, ItemStore } from "./schema";


 

export const useCustomer = create<CustomerStore>((set, get) => ({
    customer : [],
    setCustomer : (data) => set((state) => ({ customer : [...state.customer, data]}))
}))

export const useItems = create<ItemStore>((set, get) => ({
    items : [],
    setItem : (data) => set((state) => ({ items : [...state.items, data]}))
}));

export const useInvoice = create<InvoiceStore>((set, get) => ({
  invoice: {
    selectedCustomer: "",
    splitUp: [],
    discount: 0,
    grandTotal: 0,
    total: 0
  },
  setInvoice: (data) =>
    set((state) => ({
      invoice: {
        ...state.invoice,
        ...data
      }
    }))
}));
