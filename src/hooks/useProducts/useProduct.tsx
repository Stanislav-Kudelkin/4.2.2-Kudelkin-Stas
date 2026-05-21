import { useEffect } from 'react'
import { useAppSelector, useAppDispatch } from '../redux.hookcs'
import {
  fetchProducts,
  selectProducts,
  selectProductsLoading,
  selectProductsError,
} from '@/store/productsSlice'

export const useProducts = () => {
  const dispatch = useAppDispatch()
  const products = useAppSelector(selectProducts)
  const loading = useAppSelector(selectProductsLoading)
  const error = useAppSelector(selectProductsError)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])
  return { products, loading, error }
}
