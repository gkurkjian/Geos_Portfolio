import Head from 'next/head';
import "@/styles/globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>GeoStackLabs | George Kurkjian</title>
        <meta name="description" content="Portfolio of George Kurkjian, a full stack developer building web apps with Next.js, React and Node.js." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
