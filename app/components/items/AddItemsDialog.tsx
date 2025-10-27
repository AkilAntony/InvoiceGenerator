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
import { useItems } from "@/app/store";

const AddItemsDialog = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  const [itemName, setItemName] = useState("");
  const [itemPrice, setItemPrice] = useState<number>(0);

  const { setItem ,items} = useItems();

  const handleSave = () => {
    setItem({ name: itemName, price: itemPrice });
    setIsOpen(false)
  };

  console.log(items,)

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger className="hidden">Open</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Item</DialogTitle>

          <div className="mt-3 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="" className="font-semibold">
                Enter Item Name
              </label>
              <Input
                type="text"
                placeholder="eg : Redmi Note 14"
                onChange={(e) => setItemName(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="" className="font-semibold">
                Enter Item Price
              </label>
              <Input
                type="number"
                min={1}
                onChange={(e) => setItemPrice(Number(e.target.value))}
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

export default AddItemsDialog;
