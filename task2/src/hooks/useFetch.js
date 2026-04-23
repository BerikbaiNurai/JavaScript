import { useState, useEffect } from "react";

const cache = {};

export default function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cacheHit, setCacheHit] = useState(false);

    useEffect(() => {
        if (cache[url]) {
            setData(cache[url]);
            setLoading(false);
            setCacheHit(true);
        } else {
            fetch(url)
                .then((res) => res.json())
                .then((json) => {
                    cache[url] = json;
                    setData(json);
                    setLoading(false);
                });
        }
    }, [url]);

    return { data, loading, cacheHit};
}