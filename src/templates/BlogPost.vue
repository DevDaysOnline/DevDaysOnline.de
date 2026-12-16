<template>
  <Layout>
    <h1>{{ post.title }}</h1>

    <div v-html="post.content"></div>
  </Layout>
</template>

<script>
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { blogPosts } from 'virtual:content'
import { findBySlug } from '@/services/content.js'
import { getDescription } from '@/services/helper.js';

export default {
  setup() {
    const post = findBySlug(blogPosts, useRoute().params.slug)
    useHead({
      title: post.title,
      meta: [
        {
          name: 'description',
          content: getDescription(post.description, post.content)
        }
      ]
    })
    return { post }
  }
};
</script>
