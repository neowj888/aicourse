import '../styles/globals.css';
import { ProgressProvider } from '../components/ProgressContext';

/**
 * The custom App component wraps every page in a ProgressProvider to share
 * progress state across the entire application. Global styles are also
 * imported here.
 */
function MyApp({ Component, pageProps }) {
  return (
    <ProgressProvider>
      <Component {...pageProps} />
    </ProgressProvider>
  );
}

export default MyApp;