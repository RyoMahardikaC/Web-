<script setup>
import { computed } from "vue";

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});

const formattedPrice = computed(() => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(props.product.price);
});

const imageUrl = computed(() => {
  return props.product.image
    ? `/storage/products/${props.product.image}`
    : "https://placehold.co/600x400/22c55e/FFFFFF?text=Gambar";
});

// Tambahkan computed untuk truncate description dengan aman
const truncatedDescription = computed(() => {
  const description = props.product.description || '';
  return description.length > 50 
    ? description.substring(0, 50) + '...' 
    : description;
});
</script>

<template>
  <div
    class="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group"
  >
    <div class="relative h-56 w-full">
      <img
        class="h-full w-full object-cover"
        :src="imageUrl"
        :alt="product.name"
      />
    </div>
    <div class="p-6">
      <h3 class="text-xl font-semibold text-gray-900 truncate">
        {{ product.name }}
      </h3>
      <p class="mt-2 text-gray-500 text-sm h-10 line-clamp-2">
        {{ truncatedDescription }}
      </p>
      <div class="mt-4 flex justify-between items-center">
        <span class="text-lg font-bold text-green-600">
          {{ formattedPrice }}
        </span>
        <button
          class="px-4 py-2 bg-green-500 text-white text-sm font-semibold rounded-lg hover:bg-green-600 transition-colors"
        >
          + Keranjang
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>