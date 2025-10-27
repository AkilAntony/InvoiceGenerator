import React, { Dispatch, SetStateAction, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCustomer, useItems } from "@/app/store";

const AddCustomerDialog = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  const [customerName, setCusomerName] = useState("");
  const [discount, setDiscount] = useState<number>(0);
  const [warning, setWarning] = useState("");

  const { customer, setCustomer } = useCustomer();

  const handleClear = () => {
    setCusomerName("");
    setDiscount(0);
    setWarning("");
  };

  const handleSave = () => {
    if (customerName && discount) {
      setCustomer({ name: customerName, discount: discount });
      setIsOpen(false);
      handleClear();
    } else {
      setWarning("Please Enter all the fields");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger className="hidden">Open</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Customer</DialogTitle>

          {warning ? (
            <p className="text-[12px] text-red-600 mt-2">{warning}</p>
          ) : null}

          <div className="mt-3 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="" className="font-semibold">
                Enter Item Name
              </label>
              <Input
                type="text"
                placeholder="eg : Jhon"
                value={customerName}
                onChange={(e) => setCusomerName(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="" className="font-semibold">
                Enter Customer's Discount
              </label>
              <Input
                type="number"
                placeholder="10"
                min={0}
                max={100}
                // value={discount}
                onChange={(e) => {
                  const value = Number(e.target.value);

                  // Prevent NaN from breaking state
                  if (isNaN(value)) {
                    setDiscount(0);
                    return;
                  }

                  const discountValue = Math.min(Math.max(value, 0), 100);
                  setDiscount(discountValue);
                }}
              />
              
            </div>

            <div className="flex justify-end mt-2 ">
              <Button
                className="bg-blue-500 cursor-pointer hover:bg-blue-300"
                onClick={handleSave}
              >
                Save
              </Button>
            </div>
          </div>

          <DialogDescription></DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default AddCustomerDialog;
