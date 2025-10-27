"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathName = usePathname();

  const navMenus = [
    {
      name: "Customers",
      route: "/customers",
    },
    {
      name: "Items",
      route: "/items",
    },
    {
      name: "Invoice",
      route: "/invoice",
    },
  ];

  return (
    <div className="section-wrap flex  items-center justify-between   w-full h-[60px] ">
      {/* nav items */}
      <h1 className="text-2xl font-bold text-gray-950 text">Invoice Generator</h1>
      <div className="flex justify-end text-white text-[12px] md:text-[14px] items-center gap-5">
        {navMenus.map((menu, index) => (
          <Link
            href={menu.route}
            key={index}
            className={`cursor-pointer py-1 border border-gray-300  px-3 ${
              pathName === menu.route ? "bg-gray-900" : "text-black"
            } rounded-sm`}
          >
            {menu.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Navbar;
