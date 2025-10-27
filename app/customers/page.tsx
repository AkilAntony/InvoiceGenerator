"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { Button } from "@/components/ui/button";

import AddCustomerDialog from "../components/customer/AddCustomerDialog";
import CustomerList from "../components/customer/CustomerList";

  const page = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="    font-sans  bg-white">
     
      <div className="section-wrap   py-3">
        <div className="flex justify-end">
          <Button
            className="bg-green-600 cursor-pointer"
            onClick={() => setIsOpen(true)}
          >
            Add Customer
          </Button>
        </div>

        {/* Items list */}
        <CustomerList />

        <AddCustomerDialog isOpen={isOpen} setIsOpen={setIsOpen} />
      </div>
    </div>
  );
};


export default page
