<template>
  <Layout>
    <div>
      <h1>Impressum</h1>
      <div class="session">
        <div>
          <p>
            Die dev-days-online werden Präsentiert und Organisiert
            <br />von
                        <a href="https://blog.der-albert.com">Albert Weinert</a>,
            <br />sowie dem
            <a href="https://www.dotnet-day-franken.de">.NET Day Franken</a>,
            <br />der
            <a href="https://dotnet-cologne.de">dotnet Cologne</a>,
            <br />den
            <a href="https://md-devdays.de/">Magdeburger Developer Days</a>.
          </p>
          <p>Albert Weinert: <a href="mailto:albert@dev-days-online.de">albert@dev-days-online.de</a><br/>Im Kämpchen 5, 41569 Rommerskirchen</p>
        </div>
      </div>
    </div>
    <br />
    <div>
      <h2>Datenschutz</h2>
      <div class="session">
        <div>
          <p>
            Wir hosten diese Seite auf
            <a href="https://www.netlify.com/">www.netlify.com</a>. Deren Datenschutz Bestimmungen findest Du
            <a
              href="https://www.netlify.com/gdpr/"
            >www.netlify.com/gdpr</a>
          </p>
          <p>Es gibt keine Tracker oder Cookies auf dieser Seite, somit gibt es dazu nichts zu sagen.</p>
          <p>
            Der Live Stream wird auf
            <a href="https://www.twitch.tv">twitch.tv</a> durchgeführt. Für die Teilnahme am Chat ist ein dortiges Benutzerkonto erforderlich.
            Deren Datenschutz Bestimmungen findest Du
            <a
              href="https://www.twitch.tv/p/legal/privacy-notice/"
            >www.twitch.tv/p/legal/privacy-notice</a>
          </p>
        </div>
      </div>
    </div>
    <br />
    <div>
      <h2>Danksagungen</h2>
      <div class="session">
        <p>Danke an alle Vortragenden die sich so spontan bereit erklärt haben hier einen Vortrag zu halten</p>
        <p>Danke an <a href="https://twitter.com/RolandWeigelt">Roland Weigelt</a>. Die guten Texte auf dieser
        Seite wurden maßgeblich von Ihm mitgestaltet. Die mit den Fehlern und dem komischen Satzbau stammen von Albert.</p>
        <p>Danke an die Organistoren der drei Konferenzen. Für die aquise der Sponsoren und das Informieren Ihrer Teilnehmer.</p>
        <p>
          Danke an
          <a href="https://www.handmade-systems.de/">Mariusz Kogut</a> für das Logo und zusätzliche After Effects Animationen.
        </p>
                <p>
          Danke an <a href="https://obs.ninja/">OBS.ninja</a> damit werden alle WebCams, Ton und Bildschirme in den Live Stream übertragen. 
          Danke auch den Author <a href="https://github.com/steveseguin">Steve Seguin</a> für das beantworten meiner Fragen.
        </p>

      </div>
    </div>
  </Layout>
</template>

<script>
import { useHead } from '@unhead/vue'

export default {
  setup() {
    useHead({ title: 'Impressum' })
  }
};
</script>
