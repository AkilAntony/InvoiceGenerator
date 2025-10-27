"use client";
import { useCustomer, useInvoice, useItems } from "@/app/store";
import React, { useEffect, useMemo, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Customer, Invoice } from "@/app/schema";
import { Input } from "@/components/ui/input";
import InvoiceSummary from "./InvoiceSummary";
import { Divide } from "lucide-react";

const CreateInvoice = () => {
  const { customer: customers } = useCustomer();
  const { items } = useItems();

  const { invoice, setInvoice } = useInvoice();

  useEffect(() => {
    if (!invoice.selectedCustomer && items.length > 0) {
      setInvoice({
        splitUp: items.map((ele, index) => ({
          id: index + 1,
          rate: 0,
          totalAmount: 0,
          item: "",
          quantity: 0,
        })),
      });
    }
  }, [items, invoice.selectedCustomer]);

  const handleSelectCustomer = (customer: string) => {
    setInvoice({
      selectedCustomer: customer,
      discount: customers.find((ele) => ele.name === customer)?.discount ?? 0,
    });
  };

  const handleItemChange = (item: string, id: number) => {
    setInvoice({
      splitUp: invoice.splitUp.map((ele) =>
        ele.id === id
          ? {
              ...ele,
              item,
              rate:
                items.find((itemData) => itemData.name === item)?.price ?? 0,
              quantity: 1,
              totalAmount:
                (items.find((itemData) => itemData.name === item)?.price ?? 0) *
                1,
            }
          : ele
      ),
    });
  };

  const handleQuantityChange = (quantity: number, id: number) => {
    setInvoice({
      splitUp: invoice.splitUp.map((data) =>
        data.id === id
          ? { ...data, quantity, totalAmount: data.rate * quantity }
          : data
      ),
    });
  };

  const total = useMemo(() => {
    if (invoice.splitUp.length > 0) {
      return invoice.splitUp.reduce((acc, curr) => acc + curr.totalAmount, 0);
    } else return 0;
  }, [invoice.splitUp]);

  const discount = useMemo(() => {
    if (invoice.splitUp.length > 0) {
      const total = invoice.splitUp.reduce(
        (acc, curr) => acc + curr.totalAmount,
        0
      );
      const discount = (total * invoice.discount) / 100;
      return discount;
    } else return 0;
  }, [invoice.selectedCustomer, total, invoice.splitUp ]);

  const grandTotal = useMemo(() => {
    return total - discount;
  }, [discount, total, invoice.splitUp]);

  return (
    <>
      {customers.length > 0 ? (
        <div className=" ">
          <h1 className="font-bold text-[14px] md:text-[20px] mt-3">
            Create Invoice
          </h1>

          {/* customer select */}
          <div className="flex   gap-2 items-center mt-3 mb-5 ">
            <label htmlFor="">Customer : </label>
            <select
              className="border border-gray-300 min-w-[200px]   px-3 py-1 rounded"
              value={invoice.selectedCustomer ?? customers[0].name}
              onChange={(e) => handleSelectCustomer(e.target.value)}
            >
              <option value="">Select</option>
              {customers.map((ele, index) => (
                <option key={index}>{ele.name}</option>
              ))}
            </select>
          </div>

          {/* Table Editor */}
          <div className="mt-5 border rounded" id="invoiceArea">
            <Table>
              <TableHeader className="bg-gray-200">
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Rate</TableHead>
                  <TableHead>Total Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoice.splitUp.length > 0 ? (
                  invoice.splitUp.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <div className="flex gap-2 items-center mt-3 mb-5 ">
                          <select
                            className="border border-gray-300  px-3 py-1 rounded"
                            value={item.item}
                            onChange={(e) =>
                              handleItemChange(e.target.value, item.id)
                            }
                          >
                            <option value="">Select Items</option>
                            {items.map((ele, index) => (
                              <option key={index}>{ele.name}</option>
                            ))}
                          </select>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          className="max-w-max"
                          placeholder="eg : 3"
                          value={item.quantity ?? ""}
                          min={1}
                          onChange={(e) =>
                            handleQuantityChange(
                              Number(e.target.value),
                              item.id
                            )
                          }
                        />
                      </TableCell>
                      <TableCell>{item.rate}</TableCell>
                      <TableCell>{item.totalAmount}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell>No Items available</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      ) : <div className="flex mt-3 mx-auto text-center flex-col ">Please add products and customer to generate Invoice</div>}

      {invoice.splitUp.length  > 0 ? (
        <InvoiceSummary
          discount={discount}
          grandTotal={grandTotal ?? 0}
          total={total}
        />
      ) : null}
    </>
  );
};

export default CreateInvoice;
