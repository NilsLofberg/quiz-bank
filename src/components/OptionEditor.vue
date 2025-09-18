<template>
  <div class="d-flex align-center mb-2">
    <v-text-field
      v-model="option.answer"
      label="Option Text"
      class="mr-2"
      required
    />
    <v-checkbox
      v-model="option.isCorrect"
      label="Correct"
      class="mr-2"
    />
    <v-btn icon @click="$emit('remove')">
      <v-icon color="red">mdi-delete</v-icon>
    </v-btn>
  </div>
</template>

<script setup lang="ts">
import type { ClosedEndedQuestionOption } from '@/types/quiz'

const props = defineProps<{ option: ClosedEndedQuestionOption }>()
</script>
