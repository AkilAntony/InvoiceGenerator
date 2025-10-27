"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { Button } from "@/components/ui/button";
import AddItemsDialog from "../components/items/AddItemsDialog";
import { useItems } from "../store";
import ItemList from "../components/items/ItemList";

const page = () => {
  const [isOpen, setIsOpen] = useState(false);

  const {items} = useItems();

  return (
    <div className="    font-sans  bg-white">
   
     
      <div className="section-wrap   py-3">
        <div className="flex justify-end">
          <Button
            className="bg-green-600 cursor-pointer"
            onClick={() => setIsOpen(true)}
          >
            Add Item
          </Button>
        </div>

        {/* Items list */}
        <ItemList />

        <AddItemsDialog isOpen={isOpen} setIsOpen={setIsOpen} />
      </div>
    </div>
  );
};

export default page;
