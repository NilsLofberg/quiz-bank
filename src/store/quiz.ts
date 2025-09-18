import { defineStore } from 'pinia'
import type { Quiz } from '@/types/quiz'

export const useQuizStore = defineStore('quiz', {
  state: () => ({
    quizzes: [] as Quiz[],
  }),
  actions: {
    addQuiz(quiz: Quiz) {
      this.quizzes.push(quiz)
      this.saveToLocalStorage()
    },
    removeQuiz(id: string) {
      this.quizzes = this.quizzes.filter(q => q.id !== id)
      this.saveToLocalStorage()
    },
    getQuiz(id: string) {
      return this.quizzes.find(q => q.id === id)
    },
    loadFromLocalStorage() {
      const data = localStorage.getItem('quizzes')
      if (data) this.quizzes = JSON.parse(data)
    },
    saveToLocalStorage() {
      localStorage.setItem('quizzes', JSON.stringify(this.quizzes))
    },
  },
})
