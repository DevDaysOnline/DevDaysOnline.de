<template>
  <Layout>
    <h1>Sprecherinnen und Sprecher</h1>
    <div v-for="node in speakers" :key="node.path">
      <div class="dev-card">
        <div class="logo" :title="`Bild von ${node.name}`">
          <img class="rounded-image" :src="node.imageThumb || ''" :srcset="node.imageThumb ? `${node.imageThumb} 1x, ${node.imageThumb2x} 2x` : undefined" width="180" height="180" />
        </div>
        <div class="text">
          <router-link :to="node.path">
            <h2 v-html="node.name" />
          </router-link>
          <div v-html="node.description" />
          <router-link class="more" :to="node.path">mehr...</router-link>
          <br/>
          <h3 v-if="node.sessions.length > 1">Sessions</h3>
          <h3 v-if="node.sessions.length == 1">Session</h3>
          <ul>
            <li v-for="session in node.sessions" :key="session.path">
              <router-link :to="session.path">{{session.title}}</router-link>
            </li>
          </ul>
        </div>
      </div>
      <br />
    </div>
  </Layout>
</template>

<script>
import { useHead } from '@unhead/vue'
import { speakersBySlug as speakers } from '@/services/content.js'

export default {
  setup() {
    useHead({ title: 'Sprecher/innen' })
    return { speakers }
  }
};
</script>