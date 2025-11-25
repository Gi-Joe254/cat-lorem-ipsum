import mime from "mime-types"

export const sendRes = (res, statusCode, data, filePath)=> {
    
    const mimeType = mime.lookup(filePath)
    res.writeHead(statusCode, {"Content-Type": mimeType || 'application/octet-stream'})
    res.end(data)
}
