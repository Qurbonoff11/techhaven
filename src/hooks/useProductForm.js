import { useCallback, useState } from 'react'
import { EMPTY_PRODUCT } from '../data/products'
import { useProducts } from '../context/ProductsContext'
import { resizeImage } from '../utils/image'

export default function useProductForm(item, onDone) {
  const { saveProduct } = useProducts()
  const [form, setForm] = useState(() => item ?? EMPTY_PRODUCT)
  const setField = useCallback((key, value) => setForm(f => ({ ...f, [key]: value })), [])
  const pickImage = useCallback(async file => { if (file) setField('image', await resizeImage(file)) }, [setField])
  const submit = () => {
    if (!form.name.trim()) return
    saveProduct(form)
    onDone()
  }
  return { form, setField, pickImage, submit }
}
