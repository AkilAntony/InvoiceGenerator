import React from "react";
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
import { useCustomer } from "@/app/store";

const CustomerList = () => {
  const { customer } = useCustomer();
  return (
    <div className="mt-3   border-gray-200 mx-auto">
      {customer.length > 0 ? (
        <div className="border ">
          <Table>
            <TableHeader className="bg-gray-300">
              <TableRow>
                <TableHead>Customer Name</TableHead>
                <TableHead>Discount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customer.length > 0
                ? customer.map((customer, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">
                        {customer.name}
                      </TableCell>

                      <TableCell className="font-medium">
                        {customer.discount} %
                      </TableCell>
                    </TableRow>
                  ))
                : null}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="text-center mt-3">No Customer Available</div>
      )}
    </div>
  );
};

export default CustomerList;
