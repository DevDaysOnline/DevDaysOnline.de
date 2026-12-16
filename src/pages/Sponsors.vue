<template>
  <Layout>
    <h1>Sponsoren</h1>
    <div v-for="node in sponsors" :key="node.slug">
      <Sponsor :name="node.name" :image="node.image" :content="node.content" :url="node.url" />
    </div>
  </Layout>
</template>

<script>
import { useHead } from '@unhead/vue'
import Sponsor from '@/components/Sponsor.vue'
import { sponsorsBySlug as sponsors } from '@/services/content.js'

export default {
  components: {
    Sponsor
  },
  setup() {
    useHead({ title: 'Sponsoren' })
    return { sponsors }
  }
};
</script>