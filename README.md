This is a Medal Count app and bootstrapped by [create-next-app](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

![Medal Count App](./docs/app_snapshot.png)
![Error message](./docs/error_snapshot.png)

## Getting Started

Before running the frontend app, we have to kick start the json server first to mock the medal api endpoint. It would render error message on the page if not starting the mock server but accessing the app.

```bash
npm run json-server
```

Open [http://localhost:3001/medals](http://localhost:3001/medals) with your browser to see the mock medal data response.

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the app.

We can also start Frontend app and mock endpoint in single command:

```bash
npm run dev:all
```

## Build and run

```bash
npm run build
npm run start
```

## Run unit tests

```bash
npm run test
npm run test:watch
npm run test:coverage
```

## Future improvements

### Error handling

- Currently it is only display generic error message on the screen with retry functionality. We can add retry mechanism
- Add different error types (network, server, timeout) with specific messages

### Enhanced features and accessibility

- Implement search filter by country names
- Add keyboard navigation (arrow keys, tab order)

### Refactoring

- Decouple fetching medal data logic with React hook to slim down the logic inside MedalTable and it can be reusable for other components

### Performance and scalability

- Currently fetches all data on every load and sorts on every render, we can fetching data with pagination and limit the data size for each fetch
- Following up on pagination, we can have scroll to load feature which fetching countries beyond top 10
- Memorize expensive sorting operations
- Add data caching with proper invalidation strategies
- Consider server side filtering and sorting for very large datasets
