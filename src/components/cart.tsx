
'use client';
import { useCart } from "@/context/cart-context";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { Minus, Plus, Trash2 } from "lucide-react";

export function Cart() {
    const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, total } = useCart();
    
    return (
        <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
            <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
                <SheetHeader className="px-6">
                    <SheetTitle>Shopping Cart ({cartItems.length})</SheetTitle>
                </SheetHeader>
                <Separator />
                {cartItems.length === 0 ? (
                     <div className="flex flex-1 items-center justify-center">
                        <div className="text-center">
                            <p className="text-2xl font-headline">Your cart is empty</p>
                            <p className="text-muted-foreground mt-2">Add some items to get started!</p>
                            <Button className="mt-4" onClick={() => setIsCartOpen(false)}>Continue Shopping</Button>
                        </div>
                    </div>
                ) : (
                    <>
                    <ScrollArea className="flex-1">
                        <div className="flex flex-col gap-6 p-6">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex items-start gap-4">
                                    <img src={item.imageUrl} alt={item.name} className="h-24 w-24 rounded-md object-cover" />
                                    <div className="flex-1">
                                        <h3 className="font-semibold">{item.name}</h3>
                                        <p className="text-sm text-muted-foreground">
                                            {item.size} / {item.color}
                                        </p>
                                        <p className="font-semibold mt-1">${item.price.toFixed(2)}</p>
                                        <div className="flex items-center justify-between mt-3">
                                            <div className="flex items-center border rounded-md w-fit">
                                                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus className="h-4 w-4" /></Button>
                                                <span className="w-8 text-center text-sm">{item.quantity}</span>
                                                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus className="h-4 w-4" /></Button>
                                            </div>
                                             <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={() => removeFromCart(item.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                    <SheetFooter className="bg-background border-t p-6 space-y-4">
                        <div className="flex justify-between font-semibold text-lg">
                            <span>Subtotal</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                         <Button size="lg" className="w-full">Proceed to Checkout</Button>
                    </SheetFooter>
                    </>
                )}
            </SheetContent>
        </Sheet>
    )
}
