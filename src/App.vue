<template>
  <router-view />
</template>

<script>
import { useHead } from '@unhead/vue'

export default {
  setup() {
    useHead({
      htmlAttrs: { lang: 'de' },
      titleTemplate: '%s - dev-days-online'
    })
  }
}
</script>
