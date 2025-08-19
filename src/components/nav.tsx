import Link from "next/link";

const Nav = () => (
  <header>
    <h1>Code Rabbit Test!</h1>
    <nav className="flex justify-around">
      <Link href="/">Home</Link>
      <Link href="about-us">About Us</Link>
      <Link href="contact-us">Contanct Us</Link>
    </nav>
  </header>
);

export default Nav;
