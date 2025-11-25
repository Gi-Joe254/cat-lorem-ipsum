import http from "node:http"
import path from "node:path"
import { serveStatic } from "./utils/serveStatic.js"
import { savePost } from "./controllers/savePost.js"
import { sendRes } from "./utils/sendRes.js"
import { delBlogs } from "./controllers/delBlogs.js"
import { getBlogs } from "./controllers/getBlogs.js"

const PORT = process.env.PORT || 3001
const server = http.createServer( async(req, res)=> {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    //routes
    if (req.method === 'OPTIONS') {
        sendRes(res, 204)
        return
    }
    if (req.url === '/home' && req.method === 'POST') {
        await savePost(req, res)
        return
    }
    
    if (req.url === '/blogs' && req.method === 'GET') {
        await getBlogs(res)
        return
    }
    if (req.url.startsWith('/blogs') && req.method === 'DELETE') {
        await delBlogs(req, res)
        return
    }
    //fallback to serving static
    const publicDir = import.meta.dirname
    const filePath = path.join(
        publicDir, 'public',
        req.url === '/' ? 'index.html' : req.url
    )
    
   await serveStatic(res, filePath)
})
server.listen(PORT, ()=> console.log(`live on port ${PORT}...`))