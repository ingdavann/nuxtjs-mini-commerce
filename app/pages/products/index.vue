<template>
    <section class="mt-8 w-[90%] mx-auto">
        <div class="text-3xl font-bold mb-6">
            Featured Products
        </div>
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
            class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center"
        >
            <ProductCard
                v-for="product in products"
                :key="product.id"
                :product="product"
            />
        </div>
    </section>
</template>

<script setup lang="ts">
const {
    data: products,
    pending,
    error
} = await useProducts()

</script>