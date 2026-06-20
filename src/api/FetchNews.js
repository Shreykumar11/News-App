const FetchNews = async () => {
    const API_KEY = process.env.REACT_APP_API_KEY;
    const url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`;

    const newsList = await fetch(url)
        .then(async (response) => await response.json())
        .then((data) => {
            const news = data?.articles;
            console.log(data.articles)
            return news;
        })
        .catch((error) => {
            return error;
        });

    return newsList;
};

export default FetchNews;