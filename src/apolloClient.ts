
import { ApolloClient, InMemoryCache, HttpLink, ApolloLink } from "@apollo/client";
// import { onError } from '@apollo/client/link/error';

// const errorLink = onError(({ graphQLErrors, networkError }) => {
//   if (graphQLErrors) {
//     graphQLErrors.forEach(({ message, locations, path }) =>
//       console.log(
//         `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`
//       )
//     );
//   }
//   if (networkError) {
//     console.log(`[Network error]: ${networkError}`);
//   }
// });

const GITHUB_GRAPHQL_API = 'https://api.github.com/graphql';

const httpLink = new HttpLink({
  uri: GITHUB_GRAPHQL_API,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`
  }
})

const link = ApolloLink.from([httpLink])

const clint = new ApolloClient({
  link,
  cache: new InMemoryCache
})

export default  clint;