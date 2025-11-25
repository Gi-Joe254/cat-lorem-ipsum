import fs from "node:fs/promises"
import path from "node:path"

export const delData = async(id)=> {
    const dataPath = path.join(import.meta.dirname, '../data.json')
    try {
        const savedData = JSON.parse(await fs.readFile(dataPath, 'utf-8'))
        const newData = savedData.filter(item=> item.id !== id)
        //edit the data.json file with new data
        fs.writeFile(dataPath, JSON.stringify(newData, null, 2))
        console.log('deleted successfully')
    } catch (error) {
        console.log('error delData')
    }
}