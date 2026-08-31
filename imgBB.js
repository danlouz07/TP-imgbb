const formUpload = document.querySelector("#uploadForm")

const fileUpload = formUpload.image

const resultDiv = document.querySelector("#result")

formUpload.addEventListener ('submit', (e) => {
    
    e.preventDefault()

    const formData = new FormData()

    formData.append('image', fileUpload.files[0])

    SubirImagen(formData)
    
})

    const SubirImagen = async(formData) => {

        const apiKey = 'b23c0b9795d506bfa735cebc4be59b4f'

        resultDiv.innerHTML = '<p>subiendo imagen, por favor asd...</p>'
    

try {
    
    const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`,{

        method : 'POST' ,
        body : formData
    })

    const data = await response.json()
    console.log(data)

} catch (error) {

    console.log(error);
    
    
}
    }