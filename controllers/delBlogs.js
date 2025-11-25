import { sendRes } from "../utils/sendRes.js"
import { delData } from "../services/delDataService.js"

export const delBlogs = async(req, res)=> {
    const id = req.url.split('/')[2]
    try {
        await delData(id)
        sendRes(res, 200, JSON.stringify({message: 'Deleted successfully', id}))
    } catch (error) {
        console.log('error deleting')
    }
}