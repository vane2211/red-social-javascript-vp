const urlbase = 'https://jsonplaceholder.typicode.com/posts' //esta es La URL con la que interatuaremos
let posts = [] // iniciamos los posteos con un array vacío

function getData () {
    fetch(urlbase)
    .then(res  => res.json())
    .then(data => {
        posts = data 
        renderPostList()//metodo para mostrar la informacion en pantalla
    })
    .catch(error => console.error('Error al llamar a la API: ', error))
}

getData();


function renderPostList() {
    const postList = document.getElementById('postList');
    postList.innerHTML = ''; //ponemos que empiece vacio sin posteos

    posts.forEach(post => {
        const listItem = document.createElement('li'); //creamos una lista para los posteos
        listItem.classList.add('postItem'); //agregamos la clase postItem a lista para despues usar en css y darle estilos
        listItem.innerHTML = `
        
        <strong>${post.title}</strong>
        <p>${post.body}</p>
        <button onclick="editPost(${post.id})">Editar</button>
        <button onclick="deletePost(${post.id})">Borrar</button>

        <div id="editForm-${post.id}" class="editForm" style="display:none"
            <label for="editTitle"> Título: </label>
            <input type="text" id="editTitle-${post.id}" value="${post.title}" required>
            <label for="editBody">Comentario: </label>
            <textarea id="editBody-${post.id}" required>${post.body}</textarea>
            <button onclick="updatePost(${post.id})">Actualizar</button>
        </div>
        `
        postList.appendChild(listItem)
    })
}

function postData(){
    const postTitleInput = document.getElementById('postTitle');
    const postBodyInput = document.getElementById('postBody');
    const postTitle = postTitleInput.value;
    const postBody = postBodyInput.value;


    if(postTitle.trim() == '' || postBody.trim() == ''){
        alert('Los campos son obligatorios.')
    }

    fetch(urlbase,{
        method: 'POST',
        body: JSON.stringify({
            title: postTitle,
            body: postBody,
            userId: 1,
        }),
        headers: {
        'Content-type': 'application/json; charset=UTF-8',
        },
    })
    .then(res => res.json())
    .then(data => {
        posts.unshift(data)
        renderPostList();
        postTitleInput.value = ''
        postBodyInput.value = ''
    })
    .catch(error => console.error('Error al querer crear el posteo: ', error))
}

function editPost(id){
    const editForm = document.getElementById(`editForm-${id}`); 
    editForm.style.display = (editForm.style.display == 'none') ? 'block' : 'none'
}

function updatePost(id){
    const editTitle = document.getElementById(`editTitle-${id}`).value;
    const editBody = document.getElementById(`editBody-${id}`).value;

    fetch(`${urlbase}/${id}`, {
        method: 'PUT',
        body: JSON.stringify({
            id: id,
            title: editTitle,
            body: editBody,
            userId: 1,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    .then(res => res.json())
    .then(data => {
        const index = posts.findIndex(post => post.id === data.id)
        if(index != -1){ // si es distinto a -1 (-1 es que no lo econtro en el indice) entonces lo actualiza
            posts[index] = data
        }else{
            alert('Hubo un error al actualizar la información del posteo.') // si es -1 da el alerta que no encontro
        }
        renderPostList();
    })
    .catch(error => console.error('Error al querer actualizar el posteo: ', error))
}

function deletePost(id){
    fetch(`${urlbase}/${id}`, {
        method: 'DELETE',
    })
    .then(res => {
        if(res.ok){
            posts = posts.filter(post => post.id != id)
            renderPostList();
        }else {
            alert('Hubo un error y no se pudo eliminar el posteo')
        }
    })
    .catch(error => console.error('Hubo un error: ', error))

}