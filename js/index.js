movies=movies.slice(0, 50);
const elMovieList = document.querySelector(".js-movie-list");
const elMovieTemp = document.querySelector(".js-movie-template").content;
const elForm = document.querySelector(".js-form");
const elCategorySelect = elForm.querySelector(".js-categories-select");
// const elMovieModal = document.querySelector(".js-movie-modal");

const handleRenderMovies = (arr) => {
    elMovieList.innerHTML = '';
    const docFragment = document.createDocumentFragment();
    arr.forEach((movie) => {
        const cloneMovieTemp = elMovieTemp.cloneNode(true);
        cloneMovieTemp.querySelector(".js-movie-image").src = movie.img_url;
        cloneMovieTemp.querySelector(".js-movie-title").textContent = movie.title;
        cloneMovieTemp.querySelector(".js-movie-rating").textContent = movie.imdb_rating;
        cloneMovieTemp.querySelector(".js-movie-year").textContent = movie.movie_year;
        cloneMovieTemp.querySelector(".js-movie-runtime").textContent = movie.runtime;
        cloneMovieTemp.querySelector(".js-movie-text").textContent = movie.categories.join(", ");
        cloneMovieTemp.querySelector(".js-more-info").dataset = movie.imdb_id;
        docFragment.append(cloneMovieTemp);
    })
    elMovieList.append(docFragment)
}

handleRenderMovies(movies);

const handleFilterCategory = (arr) =>{
    const result = [];
    for(let movie of arr){
        const movieCategory = movie.categories;
        for(let category of movieCategory){
            if(!result.includes(category)){
                result.push(category)
            }
        }
    }
    return result;
};

const handleCreateCategoryOption = () => {
    const categories = handleFilterCategory(movies);
    for(let category of categories){
        const newOption = document.createElement("option");
        newOption.textContent = category
        newOption.value = category
        elCategorySelect.append(newOption)
    }
}

handleCreateCategoryOption()

const sortObj = {
    az: (a, b) => a.title.localeCompare(b.title),
    za: (a, b) => b.title.localeCompare(a.title),
    "old-year": (a, b) => a.movie_year - b.movie_year,
    "new-year": (a, b) => b.movie_year - a.movie_year
}

const handleSearch = (evt) => {
    evt.preventDefault();
    
    const formData = new FormData(evt.target);    
    const searchRegex = new RegExp(search.value, "gi");
    
    const searchMovies = movies.filter((movie) => {
        return (
            (search.value == "" || movie.title.match(searchRegex)) &&
            (min.value == "" || movie.movie_year >= min.value) &&
            (max.value == "" || movie.movie_year <= max.value) &&
            (category.value == "all" || movie.categories.includes(category.value)) 
        )
    });

    searchMovies.sort(sortObj[sort.value])

    handleRenderMovies(searchMovies)
}

elForm.addEventListener("submit", handleSearch)

const handleMovieClick = (evt) =>{
    const elTarget = evt.target;
    if(elTarget.matches(".js-more-info")){
        const movieId = elTarget.dataset.id;
        console.log(movieId)
    }
}

elMovieList.addEventListener("click", handleMovieClick)