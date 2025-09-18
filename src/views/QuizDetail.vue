<template>
  <v-container v-if="quiz">
    <h2>{{ quiz.name }}</h2>
    <p>{{ quiz.description }}</p>

    <h3>Questions</h3>
    <v-list>
      <v-list-item v-for="(q, index) in quiz.questions" :key="index">
        <v-list-item-content>
          <v-list-item-title>{{ index + 1 }}. {{ q.text }}</v-list-item-title>
          <v-list-item-subtitle v-if="q.type === 'ClosedEndedQuestion'">
            Options:
            <span v-for="(opt, i) in q.options" :key="i">
              {{ opt.answer }}{{ i < q.options.length - 1 ? ',' : '' }}
            </span>
          </v-list-item-subtitle>
          <v-list-item-subtitle v-else>
            Example answer: {{ q.exampleAnswer }}
          </v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>
    </v-list>

    <v-btn color="primary" class="mt-4" @click="goBack">Back to List</v-btn>
  </v-container>

  <v-container v-else>
    <p>Quiz not found.</p>
    <v-btn color="primary" @click="goBack">Back to List</v-btn>
  </v-container>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useQuizStore } from '@/store/quiz'
import { computed } from 'vue'
import type { Quiz } from '@/types/quiz'

interface Props {
  id: string
}
const props = defineProps<Props>()

const quizStore = useQuizStore()
const router = useRouter()

// reactive lookup
const quiz = computed<Quiz | undefined>(() => quizStore.getQuiz(props.id))

function goBack() {
  router.push('/quizzes')
}
</script>
