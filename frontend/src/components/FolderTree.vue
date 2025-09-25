<template>
  <div class="folder-tree" :style="{ marginLeft: '16px' }">
    <div class="folder" @click="selectFolder">
      📁 {{ localFolder.name }}
    </div>

    <div v-if="localFolder.subfolders.length > 0">
      <FolderTree
        v-for="(sub, idx) in localFolder.subfolders"
        :key="idx"
        :folder="sub"
        @select="$emit('select', $event)"
      />
    </div>
  </div>
</template>

<script setup>
/* eslint-disable no-undef */
import { reactive } from "vue"

const props = defineProps({
  folder: { type: Object, required: true }
})
const emit = defineEmits(["select"])

const localFolder = reactive({
  name: props.folder.name,
  subfolders: props.folder.subfolders || []
})

async function selectFolder() {
  emit("select", localFolder)

  if (localFolder.subfolders.length === 0 && localFolder.name !== "root") {
    const res = await fetch(`http://localhost:3000/folders?path=${localFolder.name}`)
    const data = await res.json()
    localFolder.subfolders = data.subfolders
  }
}
</script>
