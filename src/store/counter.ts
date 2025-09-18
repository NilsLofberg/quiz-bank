import { computed, ref } from "vue";
import { defineStore } from 'pinia'

export const useCounter = defineStore('counter', () => {
  const counter = ref(0);
  const value = computed(() => counter.value);

  const increase = () => {
    counter.value = counter.value + 1;
  }

  const decrease = () => {
    if (counter.value === 0) {
      return;
    }

    counter.value = counter.value - 1;
  }

  return {
    value,
    increase,
    decrease,
  };
})
