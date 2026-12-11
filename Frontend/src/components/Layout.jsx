// Layout.jsx
import Sidebar from "./Sidebar";

function Layout({ Upload }) {
  return (
    <div className="layout">
      <Sidebar />
      <main className="main-content">
        {Upload}
      </main>
    </div>
  );
}

export default Layout;