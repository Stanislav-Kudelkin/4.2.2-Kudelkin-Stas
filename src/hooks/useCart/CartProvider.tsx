import type { ReactNode } from 'react'
import { CartContext } from './CartContext'
import { useAppDispatch, useAppSelector } from '../redux.hookcs'
import {
  addToCart,
  removeFromCart,
  updateCart,
  selectCartItems,
  selectCartTotal,
} from '@/store/cartSlice'
import type { Product } from '@/modules'

interface CartProviderProps {
  children: ReactNode
}

export const CartProvider = ({ children }: CartProviderProps) => {
  const dispatch = useAppDispatch()

  const cart = useAppSelector(selectCartItems)
  const total = useAppSelector(selectCartTotal)

  const addToCartHandler = (product: Product, quantity: number = 1) => {
    dispatch(addToCart({ product, quantity }))
  }
  const updateCartHandler = (product: Product, newQuantity: number) => {
    dispatch(updateCart({ product, newQuantity }))
  }
  const removeFromCartHandler = (productId: number) => {
    dispatch(removeFromCart(productId))
  }
  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart: addToCartHandler,
        updateCart: updateCartHandler,
        removeFromCart: removeFromCartHandler,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
