<template>
  <Layout>
    <h1>{{ session.title }}</h1>
    <p><b>Zeitpunkt:</b> {{ session.date }} {{ session.time }} Uhr</p>
    <ul>
      <li v-for="speaker in session.speakersByFile" :key="speaker.path">
       <b><span v-if="speaker.sex != 'female'">Sprecher:</span>
        <span v-if="speaker.sex == 'female'">Sprecherin:</span></b> &nbsp;
         <router-link :to="speaker.path"><span v-html="speaker.name" /></router-link>
      </li>
    </ul>
    <br/>

    <div v-if="session.youtube">
      <iframe 
        width="800" 
        height="450" 
        :src="`https://www.youtube-nocookie.com/embed/${session.youtube}`" 
        frameborder="0" 
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" 
        allowfullscreen>
        </iframe>
        <a :href="`https://www.youtu.be/${session.youtube}`">https://www.youtu.be/{{ session.youtube }}</a>
        <br/>
    </div>

        <div v-html="session.content"></div>

  </Layout>
</template>

<script>
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { sessions } from 'virtual:content'
import { findBySlug } from '@/services/content.js'

export default {
  setup() {
    const session = findBySlug(sessions, useRoute().params.slug)
    useHead({ title: session.title })
    return { session }
  }
};
</script>
