import { Elysia } from "elysia"
import { readdirSync, statSync } from "fs"
import { join, resolve, relative } from "path"

function getRecursiveTree(path: string) {
  const name = path.split("/").pop() || path

  const subfolders = readdirSync(path)
    .filter((item) => {
      const fullPath = join(path, item)
      return statSync(fullPath).isDirectory()
    })
    .map((folder) => getRecursiveTree(join(path, folder)))

  return { name, subfolders }
}

// One-level only function
function getDirectChildren(path: string) {
  const name = path.split("/").pop() || path

  const subfolders = readdirSync(path)
    .filter((item) => {
      const fullPath = join(path, item)
      return statSync(fullPath).isDirectory()
    })
    .map((folder) => ({
      name: folder,
      subfolders: []
    }))

  return { name, subfolders }
}

const BASE_PATH = resolve("./data")

const app = new Elysia()
  .get("/folders", ({ query }) => {
    try {
      const targetPath = query.path
        ? resolve(BASE_PATH, query.path)
        : BASE_PATH

      
      if (!relative(BASE_PATH, targetPath).startsWith("")) {
        return { error: "Invalid path" }
      }

      return query.path
        ? getDirectChildren(targetPath) // one level
        : getRecursiveTree(targetPath)  // full tree
    } catch (err) {
      return { error: "Failed to read folders", details: String(err) }
    }
  })
  .listen(3000)

console.log(`🚀 Elysia backend running at http://localhost:3000`)
console.log(`📂 Serving folders from: ${BASE_PATH}`)


// const app = new Elysia().get("/", () => "Hello Elysia").listen(3000);
// console.log(
//   `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
// );