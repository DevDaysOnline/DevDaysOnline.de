<template>
  <Layout>
    <div class="agenda">
    <h1 >Zeitplan</h1>
    <p>Der virtuelle Einlass unter <a href="https://twitch.tv/DerAlbertLive">twitch.tv/DerAlbertLive</a> ist jeden Tag um 09:00 Uhr</p>
    <div v-for="date in dates" :key="date">
      <h2>{{ date }}</h2>
      <table>
    <tr v-for="session in sessions(date)" :key="session.path">
          <td valign="top">{{ session.time }}</td>
         <td> <router-link :to="session.path">
           <b>{{ session. title }}</b><br/>
        <span v-for="(speaker, index) in session.speakers" :key="speaker.path">
          <router-link :to="speaker.path"><span v-html="speaker.name" /></router-link>
          <span v-if="index !== (session.speakers.length - 1)">, </span>
        </span>
      </router-link></td>
    </tr>
      </table>
    </div>
    <p>Die Agenda kann sich jederzeit ändern.</p>
    </div>
  </Layout>
</template>

<script>
import { useHead } from '@unhead/vue'
import { sessionsByDate } from '@/services/content.js'

function arrayUniqueFilter(value, index, self) {
  if (value === undefined) {
    return false;
  }

  return self.indexOf(value) === index;
}

export default {
  setup() {
    useHead({ title: 'Zeitplan' })
    const dates = sessionsByDate
      .map(s => s.date)
      .filter(arrayUniqueFilter);
    return { dates }
  },
  methods: {
    sessions(date) {
      return sessionsByDate.filter(s => s.date === date);
    }
  }
};
</script>
