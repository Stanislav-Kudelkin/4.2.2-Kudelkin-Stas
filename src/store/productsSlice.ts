import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Product } from '@/modules'

interface ProductsState {
  items: Product[]
  loading: boolean
  error: string | null
}

const initialState: ProductsState = {
  items: [],
  loading: false,
  error: null,
}

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async function () {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const response = await fetch(
        'https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json',
      )

      if (!response.ok) throw Error(`Ошибка загрузки: ${response.status}`)

      const data = await response.json()
      return data
    } catch (error) {
      console.error('Ошибка:', error)
    }
  },
)

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(
        fetchProducts.fulfilled,
        (state, action: PayloadAction<Product[]>) => {
          state.loading = false
          state.items = action.payload
        },
      )
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = (action.payload as string) || 'Ошибка загрузки'
      })
  },
})

export const selectProducts = (state: { products: ProductsState }) =>
  state.products.items
export const selectProductsLoading = (state: { products: ProductsState }) =>
  state.products.loading
export const selectProductsError = (state: { products: ProductsState }) =>
  state.products.error

export default productsSlice.reducer
