<template>
  <v-container>
    <h2>Quiz List</h2>

    <!-- Button to create a new quiz -->
    <v-btn color="primary" class="mb-4" to="/quizzes/new">
      Create New Quiz
    </v-btn>

    <!-- If there are no quizzes -->
    <div v-if="quizzes.length === 0">
      <p>No quizzes to view</p>
    </div>

    <!-- List quizzes if they exist -->
    <v-list v-else>
      <v-list-item
        v-for="quiz in quizzes"
        :key="quiz.id"
        @click="viewQuiz(quiz.id)"
        class="pointer"
      >
        <v-list-item-content>
          <v-list-item-title>{{ quiz.name }}</v-list-item-title>
          <v-list-item-subtitle>{{ quiz.description }}</v-list-item-subtitle>
        </v-list-item-content>
        <v-list-item-action>
          <v-btn icon @click.stop="deleteQuiz(quiz.id)">
            <v-icon color="red">mdi-delete</v-icon>
          </v-btn>
        </v-list-item-action>
      </v-list-item>
    </v-list>
  </v-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useQuizStore } from '@/store/quiz'

const quizStore = useQuizStore()
quizStore.loadFromLocalStorage()
const router = useRouter()
const quizzes = computed(() => quizStore.quizzes)

function viewQuiz(id: string) {
  router.push(`/quizzes/${id}`)
}

function deleteQuiz(id: string) {
  if (confirm('Are you sure you want to delete this quiz?')) {
    quizStore.removeQuiz(id)
  }
}
</script>