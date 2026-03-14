"use client";

import useCartStore from "@/stores/cartStores";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCallback } from "react";
import { ca } from "zod/v4/locales";


const ShoppingCartIcon = () => {
  const {cart, hasHydrate} = useCartStore();
  if(!hasHydrate) return null;
  return (
    <Link href={"/cart"} className="relative">
        <ShoppingCart className="w-4 h-4 text-gray-600"/>
        <span className="absolute -top-3 -right-3 bg-amber-400 
        text-gray-600 rounded-full w-4 h-4
        flex items-center justify-center text-xs font-medium">{cart.reduce((sum, pre) => pre.quantity + sum, 0)}</span>
    </Link>        
  );
};
export default ShoppingCartIcon;
