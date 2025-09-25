<template>
  <div>
    <h2 v-if="folder">Subfolders of {{ folder?.name }}</h2>
    <p v-else>Select a folder from the left panel</p>

    <ul v-if="folder && folder.subfolders.length > 0">
      <li v-for="(sub, idx) in folder.subfolders" :key="idx">
        📁 {{ sub.name }}
      </li>
    </ul>

    <p v-else-if="folder">No subfolders</p>
  </div>
</template>

<script setup>
/* eslint-disable no-undef */
defineProps({
  folder: { type: Object, default: null }
})
</script>
