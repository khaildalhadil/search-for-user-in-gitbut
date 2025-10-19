import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
// import { Toaster } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/sonner"
import { ApolloProvider } from '@apollo/client/react'
import clint from './apolloClient.ts'

/**
 * porject content 
 * QraphQl & Shadcn Ui & Talwind
 */

createRoot(document.getElementById('root')!).render(
  <ApolloProvider client={clint}>
    <App />
    <Toaster />
  </ApolloProvider>
);
