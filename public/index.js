
const form = document.querySelector('form')

async function handleSubmit(e) {
    e.preventDefault()
    //validate form
    if(e.target.name.value.length <= 2 || e.target.content.value.length < 200) {
        console.log('invalid input')
        return
    }
    
    const data = {
        name: e.target.name.value,
        content: e.target.content.value,
        time: new Date().toDateString()
    }
    try {
        await fetch('https://cat-ipsum.onrender.com/home', {
            method: 'POST',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify(data)
        })
        console.log('post successful')
        e.target.content.value = ''
        
    } catch (error) {
        console.log('error posting data')
    }
    
}
if(form) {
    form.addEventListener('submit', handleSubmit)
}