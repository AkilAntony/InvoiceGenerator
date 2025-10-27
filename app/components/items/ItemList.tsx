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
import { useItems } from "@/app/store";

const ItemList = () => {
  const { items } = useItems();
  return (
    <div className="mt-3   border-gray-200 rounded">
      {items.length > 0 ? (
        <div className="  border">

       
        <Table>
          <TableHeader className="bg-gray-300">
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead>Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length > 0
              ? items.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{item.name}</TableCell>

                    <TableCell className="font-medium">{item.price}</TableCell>
                  </TableRow>
                ))
              : null}

           
          </TableBody>
          
        </Table>
         </div>
      ) : (
        <div className="text-center mt-3">No items Available</div>
      )}
    </div>
  );
};

export default ItemList;
