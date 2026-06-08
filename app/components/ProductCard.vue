<template>
  <Card>
    
    <template #header>
      <img
        :alt="product.title"
        :src="product.images[0]"
        class="w-full h-full object-cover rounded-t-lg"
      />
    </template>

    <template #title >
        <h4 class="m-0 text-md md:text-lg line-clamp-1">
            {{ product.title }} 
        </h4>
    </template>

    <template #subtitle>
      ${{ product.price.toFixed(2) }}
    </template>

    <template #content>
      <p class="m-0 line-clamp-2">
        {{ product.description }}
      </p>
    </template>

    <template #footer>
      <div class="flex gap-4 mt-1">
        <Button
          label="Cancel"
          severity="secondary"
          variant="outlined"
          class="w-full"
        />

        <Button
          label="Save"
          class="w-full"
        />
      </div>
    </template>

  </Card>
</template>

<script setup lang="ts">
import Card from 'primevue/card'
import Button from 'primevue/button'

defineProps({
  product: {
    type: Object,
    required: true
  }
})
</script>