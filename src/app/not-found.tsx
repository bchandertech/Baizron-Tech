import Link from "next/link";
import { Footer } from "@/components/layout/site-footer";
import { Header } from "@/components/layout/site-header";
import shellStyles from "@/components/layout/site-shell.module.css";

export default function NotFound() {
  return (
    <>
      <Header />
      <main
        id="main-content"
        style={{
          minHeight: "50vh",
          display: "grid",
          placeItems: "center",
          padding: "6rem 1.25rem",
          textAlign: "center",
        }}
      >
        <div className={shellStyles.container}>
          <p>404</p>
          <h1>Page not found</h1>
          <p>The page may have moved or the address may be incorrect.</p>
          <Link href="/">Return to homepage</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
