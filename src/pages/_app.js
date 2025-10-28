// pages/_app.js

 import '../styles/global.css';
 import { useEffect } from 'react';
 import Head from 'next/head';

 export default function App({ Component, pageProps }) {
   useEffect(() => {
     // Enable smooth scroll
     document.documentElement.style.scrollBehavior = 'smooth';
   }, []);

   return (
     <>
       <Head>
         <title>OwnaTrust Layer — Fund Real Estate Projects</title>
         <meta
           name="description"
           content="OwnaTrust Layer connects developers with accredited investors and institutions. Share your deal room, compare term sheets, and close with confidence."
         />
         <meta name="viewport" content="width=device-width, initial-scale=1" />
         <link rel="icon" href="/favicon.ico" />
       </Head>
       <Component {...pageProps} />
     </>
   );
 }