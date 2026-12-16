<template>
  <Layout>
    <h1>{{ speaker.name }}</h1>

  <div class="dev-card">
        <div class="logo" :title="`Bild von ${speaker.name}`">
          <img class="rounded-image" :src="speaker.imageThumb || ''" :srcset="speaker.imageThumb ? `${speaker.imageThumb} 1x, ${speaker.imageThumb2x} 2x` : undefined" width="180" height="180" />
        </div>
        <div class="text">
          <router-link :to="speaker.path">
            <h2 v-html="speaker.name" />
          </router-link>
          <div v-html="speaker.content" />
          <br/>
          <h3 v-if="speaker.sessions.length > 1">Sessions</h3>
          <h3 v-if="speaker.sessions.length == 1">Session</h3>
          <ul>
            <li v-for="session in speaker.sessionsByFile" :key="session.path">
              <router-link :to="session.path">{{session.title}}</router-link>
            </li>
          </ul>
        </div>
      </div>
  </Layout>
</template>

<script>
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { speakers } from 'virtual:content'
import { findBySlug } from '@/services/content.js'
import { getDescription } from '@/services/helper.js';

export default {
  setup() {
    const speaker = findBySlug(speakers, useRoute().params.slug)
    useHead({
      title: speaker.name,
      meta: [
        {
          name: 'description',
          content: getDescription(speaker.description, speaker.content)
        }
      ]
    })
    return { speaker }
  }
};
</script>
