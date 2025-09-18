<template>
  <div class="question-editor mb-4 p-2" style="border: 1px solid #ccc; border-radius: 4px;">
    <v-text-field v-model="question.text" label="Question Text" required />

    <v-select
      v-model="question.type"
      :items="['OpenEndedQuestion', 'ClosedEndedQuestion']"
      label="Question Type"
      required
    />

    <!-- Open-ended example answer -->
    <div v-if="question.type === 'OpenEndedQuestion'">
      <v-text-field v-model="question.exampleAnswer" label="Example Answer" />
    </div>

    <!-- Closed-ended question options -->
    <div v-if="question.type === 'ClosedEndedQuestion'">

      <h4>Options</h4>
      <OptionEditor
        v-for="(opt, i) in question.options"
        :key="i"
        :option="opt"
        @remove="removeOption(i)"
      />
      <v-btn text @click="addOption">Add Option</v-btn>
    </div>

    <v-btn color="error" text class="mt-2" @click="$emit('remove')">Remove Question</v-btn>

  </div>
</template>

<script setup lang="ts">
import type { Question, ClosedEndedQuestion} from '@/types/quiz'
import OptionEditor from './OptionEditor.vue'
import { watch } from 'vue'

const props = defineProps<{ question: Question }>()

watch(
  () => props.question.type,
  (newType) => {
    for (const key in props.question) {
        delete (props.question as any)[key]
    }
    if (newType === 'ClosedEndedQuestion') {
      // Clear the object completely and rebuild
      Object.assign(props.question, {
        type: 'ClosedEndedQuestion',
        text: '',
        options: [{ answer: '', isCorrect: false }],
      })
    } else if (newType === 'OpenEndedQuestion') {
      Object.assign(props.question, {
        type: 'OpenEndedQuestion',
        text: '',
        exampleAnswer: '',
      })
    }
  },
  { immediate: true }
)

function addOption() {
  console.log(props.question as ClosedEndedQuestion)
  if (props.question.type === 'ClosedEndedQuestion') {
    props.question.options.push({ answer: '', isCorrect: false })
  }
}

function removeOption(index: number) {
  if (props.question.type === 'ClosedEndedQuestion') {
    props.question.options.splice(index, 1)
  }
}
</script>
