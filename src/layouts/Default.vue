<template>
  <div class="container dev-container">
    <header>
      <nav>
        <div class="img-container">
          <img src="/dev-days-online-logo.png" alt="Logo Dev Days" />
        </div>
        <div class="nav-container">
          <div>
            <router-link to="/">Startseite</router-link>
            <router-link to="/agenda/">Zeitplan</router-link>
            <router-link to="/sessions/">Sessions</router-link>
            <router-link to="/speakers/">Sprecher/Innen</router-link>
            <router-link to="/sponsors/">Sponsoren</router-link>
            <router-link to="/support/">Unterstützen</router-link>
            <router-link to="/imprint/">Impressum</router-link>
          </div>
        </div>
      </nav>
    </header>
    <div class="content">
      <slot />
    </div>
  </div>
</template>
