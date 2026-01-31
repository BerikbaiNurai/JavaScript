async function safeApiRequest(url, options = {}, timeout = 5000) {
    const controller = new AbortController();
    const timeId = setTimeout(() => controller.abort(), timeout);

    try {
        const response = await fetch (url, {...options, signal: controller.signal});
        clearTimeout(timeId);

        if (!response.ok) {
            return {success: false, errr: `HTTP error: ${response.status}`};
        }

        const data = await response.json();
        return {success: true, data};
    } catch (error) {
        return {success: false, error: error.message};
    }
}

safeApiRequest('https://jsonplaceholder.typicode.com/todos/1')
    .then(result => console.log(result));