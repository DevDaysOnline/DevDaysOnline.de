<template>
  <Layout>
    <h1 class="dev-card">Sessions</h1>
    <div v-for="node in sessions" :key="node.path">
      <router-link :to="node.path">
        <h2 v-html="node.title" />
      </router-link>
      <div class="session">
        <div v-html="node.description" />
        <router-link class="more" :to="node.path">mehr...</router-link>
      </div>
      <br />
    </div>
  </Layout>
</template>

<script>
import { useHead } from '@unhead/vue'
import { sessionsBySlug as sessions } from '@/services/content.js'

export default {
  setup() {
    useHead({ title: 'Sessions' })
    return { sessions }
  }
};
</script>