"use client";
import { Cart, CartItem } from "../../../types";
import { Button } from "../../ui/button";
import { useRouter } from "next/navigation";
import { Plus, Minus } from "lucide-react";
import { toast } from "../../ui/toast";
import {
  addItemToCart,
  removeItemFromCart,
} from "../../../lib/actions/cart.actions";
import { cn } from "@/lib/utils";
import { useLayoutEffect, useRef, useState } from "react";

function QuantityReel({ quantity }: { quantity: number }) {
  const previous = useRef(quantity);
  const strip = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = quantity;
    if (from === quantity || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const animation = strip.current?.animate(
      [
        { transform: quantity < from ? "translateY(33.333%)" : "translateY(-33.333%)" },
        { transform: "translateY(0)" },
      ],
      { duration: 190, easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" },
    );
    return () => animation?.cancel();
  }, [quantity]);

  return (
    <span aria-live="polite" aria-atomic="true" className="min-w-[2ch] text-center tabular-nums">
      <span className="sr-only">{quantity}</span>
      <span aria-hidden="true" className="block h-6 overflow-hidden">
        <span ref={strip} className="relative -top-6 flex flex-col leading-6">
          <span>{quantity + 1}</span>
          <span>{quantity}</span>
          <span>{quantity - 1}</span>
        </span>
      </span>
    </span>
  );
}

const AddToCart = ({ items: item, cart, stock, className }: {
  items: CartItem;
  cart?: Cart;
  stock: number;
  className?: string;
}) => {
  const router = useRouter();

  const confirmedQuantity =
    cart?.items.find((entry) => entry.productId === item.productId)?.qty ?? 0;
  const [quantity, setQuantity] = useState(confirmedQuantity);
  // Keep the tap target alive across saves and intermediate server renders.
  const desired = useRef(confirmedQuantity);
  const saved = useRef(confirmedQuantity);
  const saving = useRef(false);

  const toastChange = useRef(0);
  const cartToastId = useRef<string | null>(null);

  const showCartToast = (description: string, type: "success" | "error") => {
    if (type === "error") toastChange.current = 0;
    const options = {
      type,
      priority: type === "error" ? "high" as const : "low" as const,
      description,
      timeout: 5000,
      actionProps: type === "success" ? {
        children: "Go To Cart",
        onClick: () => router.push("/cart"),
      } : undefined,
    };

    if (cartToastId.current) {
      toast.update(cartToastId.current, options);
      return;
    }

    cartToastId.current = toast.add({
      ...options,
      onClose: () => {
        cartToastId.current = null;
        toastChange.current = 0;
      },
    });
  };

  const saveQuantity = async () => {
    saving.current = true;
    try {
      while (saved.current !== desired.current) {
        const increase = saved.current < desired.current;
        const result = increase
          ? await addItemToCart(item)
          : await removeItemFromCart(item.productId);

        if (!result.success || result.quantity === undefined) {
          showCartToast(result.message, "error");
          return;
        }

        saved.current = result.quantity;
        const change = increase ? 1 : -1;
        if (Math.sign(toastChange.current) !== change) {
          toastChange.current = 0;
        }
        toastChange.current += change;
        const verb = increase ? "Added" : "Removed";
        showCartToast(`${verb} ${Math.abs(toastChange.current)}×`, "success");
      }
    } catch {
      router.refresh();
      showCartToast("Could not save your cart. Try again.", "error");
    } finally {
      saving.current = false;
      desired.current = saved.current;
      setQuantity(saved.current);
    }
  };

  const changeQuantity = (delta: number) => {
    const target = desired.current + delta;
    if (target < 0 || (delta > 0 && target > stock)) return;

    desired.current = target;
    setQuantity(target);
    if (!saving.current) void saveQuantity();
  };

  return quantity > 0 ? (
    <div className="flex items-center gap-2">
      <Button
        disabled={quantity <= 0}
        variant="outline"
        type="button"
        aria-label="Decrease quantity"
        onClick={() => changeQuantity(-1)}
      >
        <Minus />
      </Button>
      <QuantityReel quantity={quantity} />
      <Button
        variant="outline"
        type="button"
        aria-label="Increase quantity"
        disabled={quantity >= stock}
        onClick={() => changeQuantity(1)}
      >
        <Plus />
      </Button>
    </div>
  ) : (
    <Button
      disabled={stock <= 0}
      className={cn("w-full motion-safe:transition-transform motion-safe:active:scale-[0.98]", className)}
      type="button"
      onClick={() => changeQuantity(1)}
    >
      <Plus /> Add to cart
    </Button>
  );
};

export default AddToCart;
