import Header from "../components/header.jsx";
import Body from "../components/body.jsx";
import Footer from "../components/footer.jsx";

function Home({ user }) {
  return (
    <>
      <Header user={user}></Header>
      <Body></Body>
      <Footer></Footer>
    </>
  );
}
export default Home;
