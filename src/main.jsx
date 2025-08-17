//main.jsx
import React from 'react'
import './index.css'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { NhostProvider } from '@nhost/react'
import { ApolloProvider } from '@apollo/client'
import nhost  from './nhost'
import apolloClient  from './apolloClient'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <NhostProvider nhost={nhost}>
      <ApolloProvider client={apolloClient}>
        <App />
      </ApolloProvider>
    </NhostProvider>
  </React.StrictMode>
)
