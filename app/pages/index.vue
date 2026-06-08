<template>
  <HeroSection />

  <section class="mt-8 w-[90%] mx-auto">
    <h2 class="text-3xl font-bold mb-6">
      Featured Products
    </h2>

    <!-- Loading -->
    <div
      v-if="pending"
      class="text-center py-10"
    >
      Loading products...
    </div>

    <!-- Error -->
    <div
      v-else-if="error"
      class="text-red-500 text-center py-10"
    >
      Failed to load products.
    </div>

    <!-- Products -->
    <div
      v-else
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      <div
        v-for="product in products"
        :key="product.id"
        class="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition"
      >
        <img
          :src="product.images[0]"
          :alt="product.title"
          class="w-full h-48 object-contain mb-4"
        >

        <h3 class="text-lg font-semibold line-clamp-1">
          {{ product.title }}
        </h3>

        <p class="text-gray-600 text-sm mt-2 line-clamp-3">
          {{ product.description }}
        </p>

        <p class="text-xl font-bold mt-4">
          ${{ product.price }}
        </p>

        <button
          class="mt-4 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import HeroSection from '~/components/HeroSection.vue'

interface Product {
  id: number
  title: string
  description: string
  price: number
  images: string[]
}

const {
  data: products,
  pending,
  error
} = await useFetch<Product[]>(
  'https://api.escuelajs.co/api/v1/products',
  {
    key: 'products',
    lazy: false,
    server: true,
    transform: (response) => {
      return response.slice(0, 8)
    }
  }
)
</script>