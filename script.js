//Сумма с задержкой (колбэк)
// function delayedAdd(a, b, delay, callback) {
//   let err;
//   if(typeof a === 'number' && typeof b === 'number') {
//     err = false
//   } else {
//     err = true
//   }
//   setTimeout(() => callback(err ? "Ошибка":null, (a+b)), delay)
// }

// delayedAdd(2, 3, 5000, (err,sum) => {
//   if (err) return console.error(err)
//   console.log('sum =', sum); // 5
// })



// Список N постов

// function getPosts(n) {
//   return fetch('https://jsonplaceholder.typicode.com/posts')
//     .then((response) => response.json())
//     .then((data) => {
//       return data.slice(0, n)
//     });
// }
// getPosts(10).then(console.log)






// Список постов с комментами //////////////////////////////////////////////////////////////////////////////
// async function getPostsWithComments(n) {
//     let posts = await fetch(`https://jsonplaceholder.typicode.com/posts`)
//     let allPosts = await posts.json()
//     let tenPost = allPosts.slice(0, n)
  
//     let comments = await fetch('https://jsonplaceholder.typicode.com/comments')
//     let allComments = await comments.json()
    
//     let result = tenPost.map(post => {
//       let postComments = allComments.filter(comment => comment.postId === post.id)
//       return {
//         userId: post.userId,
//         id: post.id,
//         title: post.title,
//         body: post.body,
//         comments: postComments
//       };
//     });
    
//     return result
// }

// getPostsWithComments(10).then(console.log)





// Список постов с комментами и юзерами //////////////////////////////////////////////////////////////////////////////
// async function getFullPosts(n) {
//     let posts = await fetch(`https://jsonplaceholder.typicode.com/posts`)
//     let allPosts = await posts.json()
//     let tenPost = allPosts.slice(0, n)
  
//     let comments = await fetch('https://jsonplaceholder.typicode.com/comments')
//     let allComments = await comments.json()

//     let users = await fetch('https://jsonplaceholder.typicode.com/users')
//     let allUsers = await users.json()
    
//     let result = tenPost.map(post => {
//       let postComments = allComments.filter(comment => comment.postId === post.id)
//       let usersPost = allUsers.filter(user => user.id === post.userId)
//       return {
//         userId: post.userId,
//         id: post.id,
//         title: post.title,
//         body: post.body,
//         comments: postComments,
//         user: usersPost
//       };
//     });
    
//     return result
// }
// getFullPosts(10).then(console.log)




// Шутка //////////////////////////////////////////////////////////////////////////////
// let jokeTitle = document.querySelector('.jokeTitle')
// let jokeText = document.querySelector('.jokeText')
// let btnNext = document.querySelector('.next')
// let btnPrev = document.querySelector('.prev')
// let current = 1
// let total = document.querySelector('.total')
// let currentPage = document.querySelector('.current')
// let allJoke = []

// async function randomJoke() {
//     btnNext.disabled = true
//     jokeTitle.textContent = 'ЗАГРУЗКА ШУТКИ'
//     jokeText.textContent = 'ПОЖАЛУЙСТА ПОШУТИТЕ'
//     let joke = await fetch(`https://official-joke-api.appspot.com/jokes/random`);
//     let responseJoke = await joke.json();
//     btnNext.disabled = false
//     allJoke.push(responseJoke);
//     jokeTitle.textContent = allJoke[current-1]['setup']
//     jokeText.textContent = allJoke[current-1]['punchline']
//     total.textContent = allJoke.length
// }

// randomJoke()

// document.querySelector('.next').addEventListener('click', () => {
//   randomJoke()
//   current++
//   currentPage.textContent = current
// })

// document.querySelector('.prev').addEventListener('click', () => {
//   if(current <=1) return
//   current--
//   currentPage.textContent = current
//   jokeTitle.textContent = allJoke[current-1]['setup']
//   jokeText.textContent = allJoke[current-1]['punchline']
// })



// Покемоны //////////////////////////////////////////////////////////////////////////////
// let pokemonBtn = document.querySelector('.pokemonBtn')
// let pokemonInp = document.querySelector('.pokemonInp')
// let pokemonStats = document.querySelector('.pokemonStats')

// async function getPokemon(name) {
//   let pokemons = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

//   if(pokemons.status === 404 || pokemons.status === 400) {
//     pokemonStats.innerHTML = `
//       <p>Покемон не найден</p>
//     `
//     return 
//   }

//   let pokemon = await pokemons.json()

//   pokemonStats.innerHTML = `
//     <h3>Имя:${pokemon.name}</h3>
//     <img src="${pokemon.sprites.front_default}" alt="">
//     <p>Вес: ${pokemon.weight}</p>
//     <p>id: ${pokemon.id}</p>
//     <p></p>
//   `
// }

// pokemonBtn.addEventListener('click', () => {
//   getPokemon(pokemonInp.value)
// })






///////////////////////////Рик и Морти
let input = document.querySelector('#search-rick')
let btnPrev = document.querySelector('.prev')
let btnNext = document.querySelector('.next')
let container = document.querySelector('.container')
let currentPageSpan = document.querySelector('.min')
let totalPagesSpan = document.querySelector('.max')
let currentPage = 1
let totalPages = 1
let timeout

async function getPokemon(name, page = 1) {
  currentPage = page;
  let charter = await fetch(`https://rickandmortyapi.com/api/character/?page=${page}&name=${name}`)
  let allCharter = await charter.json()


  if(charter.status === 404 || charter.status === 400) {
    container.innerHTML = `
      <p>Герой не найден</p>
    `
    return 
  }
  console.log(allCharter);
  
  totalPages = allCharter.info.pages
  container.innerHTML = ''

  currentPageSpan.textContent = currentPage;
  totalPagesSpan.textContent = totalPages;

  allCharter.results.forEach(element => {
    container.innerHTML += `
    <div>
      <img width='100px' height='100px' src="${element.image}" alt="">
      <p>${element.name}</p>
    </div>
    `
  })
}

input.addEventListener("input", () => {
  clearTimeout(timeout);
  timeout = setTimeout(() => {
    currentPage = 1
    getPokemon(input.value)
  }, 300); 
})

btnPrev.addEventListener('click', () => {
  if (currentPage > 1) {
    getPokemon(input.value, currentPage - 1)
  }
})

btnNext.addEventListener('click', () => {
  if (currentPage < totalPages) {
    getPokemon(input.value, currentPage + 1)
  }
})
