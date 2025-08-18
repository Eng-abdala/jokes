function getjoke() {
    return axios.get('https://v2.jokeapi.dev/joke/Programming,Dark,Pun,Spooky?blacklistFlags=racist,sexist,explicit&type=twopart')
        .then(response => response.data)
        .catch(error => {
            console.error('Error fetching joke:', error);
        });
}




function createJokeCard(joke) {
    const mainDiv = document.querySelector('.maindiv');
    mainDiv.innerHTML = ''; // Clear previous jokes
    const card = document.createElement('div');
    card.className = 'jokediv';

    const setup = document.createElement('h1');
    setup.textContent = joke.setup;

    const delivery = document.createElement('p');
    delivery.textContent = joke.delivery;

    card.append(setup);
    card.append(delivery);

    mainDiv.append(card);
    return mainDiv;
}


// display the jokes
function displayJoke() {
    getjoke()
        .then((joke) => {
        createJokeCard(joke);
    });
}
const jokeButton = document.querySelector('.newjoke');

jokeButton.addEventListener('click', displayJoke);
displayJoke();