import fs from "node:fs/promises"
import { sendRes } from "./sendRes.js"

export const serveStatic = async (res, filePath)=> {
    try {
        const data = await fs.readFile(filePath)
        sendRes(res, 200, data , filePath)
    } catch (error) {
        sendRes(res, 404, 'File not found')
    }
}