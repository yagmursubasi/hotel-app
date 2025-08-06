## Kütüphanler

- react-router-dom
- @tanstack/react-query
- react-toastify
- react-icons
- tailwindcss
- axios

## API'den gelen verilerin state'ni tutma

### Klasik Yöntem

```js
const [isLoading, setIsLoading] = useState(true);
const [data, setData] = useState(null);
const [error, setError] = useState(null);
useEffect(() => {
  axios
    .get("http://localhost:4001/api/places")
    .then((res) => setData(res.data))
    .catch((err) => setError(err.message))
    .finally(() => setIsLoading(true));
}, []);
```

### TanstackQuery Yöntemi

```js
const { isLoading, error, data } = useQuery({
  queryKey: ["places"],
  queryFn: getPlaces,
});
```
