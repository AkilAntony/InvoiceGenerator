"use client";
import { Button } from "@/components/ui/button";
import { BadgePlus, Factory } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <div className=" flex flex-col h-[50vh] items-center my-auto justify-center   font-sans  bg-white">
      <div
        className="md:w-[30%] bg-white/10 shadow-xl p-3 
      rounded-md flex  w-full border border-gray-300"
      >
        <div className="  w-full flex flex-col gap-3 items-center  justify-center">
          <BadgePlus size={35} className="text-center " />

          <p>Add Customers and Products to create Invoice </p>

          <div className="grid grid-cols-2 gap-3 ">
            <Button
              className="cursor-pointer"
              onClick={() => router.push("/customers")}
            >
              Create Customer
            </Button>
            <Button
              className="cursor-pointer"
              onClick={() => router.push("/items")}
            >
              Add Products
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
