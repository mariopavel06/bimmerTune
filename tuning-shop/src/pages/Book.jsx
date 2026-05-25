import Header from "../components/header.jsx";
import Form from "../components/form.jsx";
import Footer from "../components/footer.jsx";

function Book({ user }) {
  return (
    <>
      <Header user={user}></Header>
      <Form></Form>
      <Footer></Footer>
    </>
  );
}

export default Book;
