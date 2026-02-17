import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { VDateInput } from 'vuetify/labs/VDateInput'

import { aliases, mdi } from 'vuetify/iconsets/mdi'
// import '@mdi/font/css/materialdesignicons.css'

const icons = {
  defaultSet: 'mdi',
  aliases,
  sets: {
    mdi,
  },
}

const app = createApp(App)

const vuetify = createVuetify({
  icons,
  components: {
    ...components,
    VDateInput,
  },
  directives,
})

// app.use(createPinia())
app.use(router)
app.use(vuetify)
// app.use(VueSweetalert2);

app.mount('#app')
