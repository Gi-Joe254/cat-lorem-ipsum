const blogs = document.querySelector('#blogs')

async function handleDel(id) {
    try {
        const res = await fetch(`https://cat-ipsum.onrender.com/blogs/${id}` ,{
            method: 'DELETE'
        })
        if(!res.ok) {
            throw new Error ('response error')
        }
        console.log(`Deleted blog with ID: ${id}`)
        loadBlogs()
    } catch (error) {
        console.log('error deleting')
    }
}

async function loadBlogs() {
    try {
        const res = await fetch('https://cat-ipsum.onrender.com/blogs')
        if (!res.ok) throw new Error('Failed to fetch blogs')
        
        const data = await res.json()
        if(blogs) {
            blogs.innerHTML = ''
            data.forEach(blog => {
                blogs.innerHTML += 
                `<div class = 'blog'>
                    <strong>By, ${blog.name}</strong>
                    <p>On: ${blog.time}</p>
                    <div>${blog.content}</div>
                    <button class = 'delBlog' data-id="${blog.id}">Delete</button>
                </div>`
                
            });
        } 
    } catch (error) {
        blogs.innerHTML = '<p>No saved Blogs</p>'
    }
}

 //delegate events to elements in blogs 
blogs.addEventListener('click', (e)=> {
    if(e.target.classList.contains('delBlog')) {
        console.log('del btn clicked')
        const id = e.target.dataset.id
        handleDel(id)
        return
    }
    const blogDiv = e.target.closest('.blog')
    console.log('blog clicked')
    if(blogDiv) {
        blogDiv.classList.toggle('expandedBlog')
    }
    
})

//run the function/render saved blogs
loadBlogs()
