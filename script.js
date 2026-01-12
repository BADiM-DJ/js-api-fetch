const loadPostFormElement = document.querySelector('.load-post-form')
const postIdInputElement = document.querySelector('#post-id')
const resultElement = document.querySelector('.result')

loadPostFormElement.addEventListener('submit', (event) => {
    event.preventDefault()

    fetch(`http://localhost:3000/posts/${postIdInputElement.value}`)
        .then(response => {
            console.log('response', response)

            if (!response.ok) {
                const errorMessage = response.status === 404
                ? "No post found for the entered ID"
                    : "Something went wrong("

                throw new Error(errorMessage)
            }

            return response.json()

        })
        .then(json => {
            console.log(json)

            const { title, views } = json

            resultElement.innerHTML = `
                <p>${title}, views: ${views}</p>
            `


        })
        .catch(error => {
            resultElement.innerHTML = error.message
        })
})

const createPostFormElement = document.querySelector('.create-post-form')

createPostFormElement.addEventListener('submit', (event) => {
    event.preventDefault()

    const formData = new FormData(createPostFormElement)
    const formDataObject = Object.fromEntries(formData)

    fetch('http://localhost:3000/posts', {
        method: 'POST',
        body: JSON.stringify({
            ...formDataObject,
            views: 0,
        }),
    }).then((response) => {
        console.log('response', response)

        return response.json()
    }).then((json) => {
        console.log('json:', json)
    })
})

const searchPostsFormElement = document.querySelector('.search-posts-form')
const postViewsInputElement = document.querySelector('#post-views')

searchPostsFormElement.addEventListener('submit', (event) => {
    event.preventDefault()

    fetch(`http://localhost:3000/posts?views_gte=${postViewsInputElement.value}`)
        .then((response) => response.json())
        .then((json) => {
            console.log(json)

            resultElement.innerHTML = json
                .map(({ title, views}) => `<p>${title}, views: ${views}</p>`)
                .join('')
        })
})
