
export interface Customer{
    name : string;
    discount : number;
}

export interface Item {
    name : string;
    price : number;
}

export interface SplitUp {
    item : string;
    quantity : number;
    rate : number;
    totalAmount : number,
    id : number;
}


export interface Invoice {
    selectedCustomer : string;
    splitUp : SplitUp[],
    total : number;
    discount : number;
    grandTotal : number
}

export interface ItemStore {
    items : Item[] | [];
    setItem : ( data : Item) =>void
};

export interface CustomerStore {
    customer : Customer[] | [];
    setCustomer : ( data : Customer) =>void
}

export interface InvoiceStore {
    invoice: Invoice;
 setInvoice: (data: Partial<Invoice>) => void;
}