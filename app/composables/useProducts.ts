import type { Product } from "~/types/productType"

export const useProducts = () => {
    return useFetch<Product[]>(
        'https://api.escuelajs.co/api/v1/products',
        {
            key: 'products',
            lazy: false,
        }
    )
}