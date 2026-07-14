// store.ts
import { create } from 'zustand'

// Define types for state & actions
interface CartState {
    cartItems: {
        id: number,
        image: string,
        name: string,
        discription: string,
        price: number,
        discount: number,
        category: string,
        color: {
            id: number, color: string, image: string,
        }[],
        quantity: number

    }[],
    addToCart: (product: any, quantity: number) => void,
    updateQuantity: (id: number, quantity: number) => void
}

// Create store using the curried form of `create`
export const useCartItemStore = create<CartState>()((set) => ({
    cartItems: [],
    addToCart: (product: any, quantity: number) => set((state) => {
        const checkProduct = state.cartItems.find((item: any) => item.id === product.id)
        if (checkProduct) {
            return { cartItems: state.cartItems.filter((item: any) => item.id !== product.id) }
        }
        else {
            return { cartItems: [...state.cartItems, { ...product, quantity }] }
        }
    }),
    updateQuantity: (id: number, quantity: number) => set((state) => ({
        cartItems: state.cartItems.map((item: any) => item.id === id ? { ...item, quantity } : item)
    }))
}))