<script lang="ts" setup>
import Counter from "@/components/Counter.vue";
</script>

<template>
  <v-container>
    <v-row class="mt-4">
      <v-col cols="6" offset="3" align="center">
        <h1 class="text-h1">Welcome to the Quiz Bank!</h1>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="4" offset="4">
        <p>This is the <i>Home</i>-view, defined under <i>src/views/Home.vue</i> and rendered as defined in the router at <i>src/router/index.tx</i></p>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="4" offset="4" align="center">
        <v-btn color="primary" class="mb-4" to="/quizzes">
          View all quizes
        </v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

