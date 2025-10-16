import { ToastContainer } from "react-toastify";
import { AppProvider } from "./context/AppContext";
import "./globals.css";

export default function RootLayout({ children }) {

  return (
    <html lang="en">
      <body>
        <AppProvider >
          <ToastContainer position="bottom-right" reverseOrder={false} />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
