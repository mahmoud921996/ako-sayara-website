<template>
  <ClientOnly>
    <swiper-container ref="containerRef" :pagination="pagination" :init="false">
      <swiper-slide
        v-for="(item, index) in items"
        :key="index"
        class="swiper-slide my-4"
      >
        <slot :item="item">
          {{ item }}
        </slot>
      </swiper-slide>
    </swiper-container>
  </ClientOnly>
</template>

<script setup>
import { onMounted, ref } from "vue";

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  options: {
    type: Object,
    default: () => {},
  },
  pagination: {
    type: Boolean,
    default: false,
  },
});

const containerRef = ref();

const { pagination } = toRefs(props);

const swiper = useSwiper(containerRef, props.options || {});

defineExpose({ swiper });

onMounted(() => {
  console.log("Swiper instance:", swiper.instance);
});
</script>

<style scoped>
/*.swiper-slide {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 2rem;
  font-weight: bold;
  height: 250px;
  color: white;
}*/
</style>
