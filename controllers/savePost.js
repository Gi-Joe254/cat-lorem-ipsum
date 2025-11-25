
import fs from "node:fs/promises"
import { sendRes } from "../utils/sendRes.js"
import { nanoid } from "nanoid"
import { readBlogs } from "../services/readBlogsService.js"

export const savePost = async(req, res)=> {
    
   const savedPosts = await readBlogs()
    
   let body = ''
    
   req.on('data', chunk => {
    body += chunk.toString() 
    console.log('body >',body)
   })
   req.on('end', async()=> {
    try {
        const post = JSON.parse(body)
        //add id key with the value of nanoid to the post object
        post.id = nanoid()
        //append the parsed post to the contents of the read file
        savedPosts.push(post)
        //write the file with the new contents of the read file
        await fs.writeFile(dataPath, JSON.stringify(savedPosts, null, 2))
        sendRes(res, 200, JSON.stringify(savedPosts),dataPath)
    } catch (error) {
        sendRes(res, 400, JSON.stringify({error: 'error writing file'}))
    }
    
   })
    
}