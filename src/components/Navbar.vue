<script setup lang="ts">
import { Airplay } from 'lucide-vue-next'
</script>

<template>
  <v-container>
    <nav>
      <div class="nav-content">
        <div class="nav-left">
          <p><Airplay></Airplay></p>
        </div>
        <div class="nav-right">
          <router-link to="/">home</router-link>
          <router-link to="/pdf">pdf</router-link>
        </div>
      </div>
    </nav>
  </v-container>
</template>

<style scoped>
nav {
}
.nav-content {
  max-width: 960px;
  display: flex;
  align-items: center;
  padding: 1.6rem 1rem;
  justify-content: space-between;
  margin: auto;
  border-bottom: 1px solid gray;
}
.nav-left {
}
.nav-right {
  display: flex;
  gap: 1rem;
}
</style>
