<template>
  <div class="app">
    <div class="left-panel">
      <h2>Folder Structure</h2>
      <FolderTree 
        :folder="folderTree" 
        @select="handleSelect" 
      />
    </div>

    <div class="right-panel">
      <RightPanel :folder="selectedFolder" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import FolderTree from "./components/FolderTree.vue"
import RightPanel from "./components/RightPanel.vue"

const folderTree = ref(null)
const selectedFolder = ref(null)

async function fetchRoot() {
  const res = await fetch("http://localhost:3000/folders")
  folderTree.value = await res.json()
}

function handleSelect(folder) {
  selectedFolder.value = folder
}

onMounted(() => {
  fetchRoot()
})
</script>

<style>
.app {
  display: flex;
  height: 100vh;
}
.left-panel {
  width: 30%;
  border-right: 1px solid #ccc;
  padding: 10px;
  overflow-y: auto;
}
.right-panel {
  flex: 1;
  padding: 10px;
  overflow-y: auto;
}
</style>
