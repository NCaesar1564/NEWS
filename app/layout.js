import { ToastContainer } from "react-toastify";
import { AppProvider } from "./context/AppContext";
import "./globals.css";

export const metadata = {
  title: "Admin App",
  description: "This is admin app",
};

export default function RootLayout({ children }) {

  return (
    <html lang="en">
      <body>
        <AppProvider >
          <ToastContainer position="top-right" reverseOrder={false} />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
