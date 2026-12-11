
import { Outlet } from "react-router-dom";
import PublicNavbar from "../components/PublicNavbar";
import Footer from "../components/Footer";

export default function PublicLayout() {
  return (
    <div className="public-layout">
      <PublicNavbar />

      <main className="public-main">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
