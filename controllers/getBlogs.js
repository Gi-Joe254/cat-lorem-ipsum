import { readBlogs } from "../services/readBlogsService.js"
import { sendRes } from "../utils/sendRes.js"

export const getBlogs = async(res)=> {
    try {
        const data = await readBlogs()
        sendRes(res, 200, JSON.stringify(data), 'application/json')
    } catch (error) {
        sendRes(res, 500, JSON.stringify({ error: 'Failed to get blogs' }), 'application/json')
    }
}