<template>
  <v-container>
    <h2>Create New Quiz</h2>

    <v-form ref="formRef">
      <v-text-field v-model="name" label="Quiz Name" required />
      <v-textarea v-model="description" label="Description" rows="3" />

      <h3>Questions</h3>

      <QuestionEditor
        v-for="(q, i) in questions"
        :key="i"
        :question="q"
        @remove="questions.splice(i, 1)"
      />

      <v-btn color="secondary" class="mb-4" @click="addQuestion">Add Question</v-btn>

      <v-btn color="primary" @click="saveQuiz">Save Quiz</v-btn>
      <v-btn text @click="cancel">Cancel</v-btn>
    </v-form>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuizStore } from '@/store/quiz'
import type { Quiz, Question, OpenEndedQuestion } from '@/types/quiz'
import QuestionEditor from '@/components/QuestionEditor.vue'

const name = ref('')
const description = ref('')
const questions = ref<Question[]>([])

const formRef = ref()
const quizStore = useQuizStore()
const router = useRouter()

function addQuestion() {
  questions.value.push({
    type: 'OpenEndedQuestion',
    text: '',
    exampleAnswer: '',
  } as OpenEndedQuestion)
}

function saveQuiz() {
  if (!name.value) {
    alert('Please enter a quiz name')
    return
  }

  const id = Date.now().toString()
  const newQuiz: Quiz = {
    id,
    name: name.value,
    description: description.value,
    questions: questions.value,
  }

  quizStore.addQuiz(newQuiz)
  router.push('/quizzes')
}

function cancel() {
  router.push('/quizzes')
}
</script>
 