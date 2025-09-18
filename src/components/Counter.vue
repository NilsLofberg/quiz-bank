<script lang="ts" setup>
import { useCounter } from "@/store/counter";
import { storeToRefs } from "pinia";

const counter = useCounter();
const { increase, decrease } = counter;
const { value } = storeToRefs(counter);
</script>

<template>
  <div>
    <p>Counter example using a pinia store: {{ value }}</p>
    <v-btn @click="increase" class="mr-4">Increase</v-btn>
    <v-btn @click="decrease">Decrease</v-btn>
  </div>
</template>

