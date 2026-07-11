const quoteElement = document.querySelector('#quote');
const authorElement = document.querySelector('#author');
const button = document.querySelector('#button');

const urlAPI = 'https://api.api-ninjas.com/v2/randomquotes?categories=success,wisdom';
const keyAPI = '1oqfOTqcojLAV8I8cCvSLuXyac625mrEuNF1BGod';

const getQuote = () => {
  fetch(urlAPI, {
    headers: {
      'X-Api-Key': keyAPI,
    },
  })
    .then(data => data.json())
    .then(item => {
      // console.log(item[0]);
      quoteElement.textContent = item[0].quote;
      authorElement.textContent = item[0].author;
    })
    .catch(error => {
      console.error('Error Fatching Quotes', error);
    });
};
getQuote();
button.addEventListener('click', getQuote);