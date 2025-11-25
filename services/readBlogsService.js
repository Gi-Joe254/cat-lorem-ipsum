import fs from "node:fs/promises"
import path from "node:path"

export const readBlogs = async()=> {
    const dataPath = path.join(import.meta.dirname, '../data.json')
    let data
    try {
        data = await fs.readFile(dataPath, 'utf-8')
        return JSON.parse(data)
    } catch (error) {
        console.log('error getting blogs')
        return []
    }
} 