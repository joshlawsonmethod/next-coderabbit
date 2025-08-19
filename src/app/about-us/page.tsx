import Nav from "@/components/nav";
import greet from "@/helpers/greet";

const Page = () => (
  <>
    <Nav />
    <h1>{`${greet("Josh")}, this is the About Us page.`}</h1>
  </>
);

export default Page;
