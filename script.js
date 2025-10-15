async function searchCountry() {
    const name = document.getElementById('countryInput').value;
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = "Loading...";

    try {
        const response = await fetch(`https://restcountries.com/v3.1/name/${name}`);
        if (!response.ok) throw new Error("Country not found");
        const data = await response.json();

        resultDiv.innerHTML = data.map(country => `
            <div class="country">
                <h2>${country.name.common}</h2>
                <p>Region: ${country.region}</p>
                <p>Population: ${country.population.toLocaleString()}</p>
                <p>Capital: ${country.capital ? country.capital[0] : 'N/A'}</p>
                <img src="${country.flags.png}" alt="Flag">
            </div>
        `).join('');
    } catch (err) {
        resultDiv.innerHTML = err.message;
    }
}
