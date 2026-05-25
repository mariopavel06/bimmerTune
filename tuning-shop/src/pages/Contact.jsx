import Header from "../components/header.jsx";
import Footer from "../components/footer.jsx";
import ContactMiddle from "../components/contactMiddle.jsx";

function Contact({ user }) {
  return (
    <>
      <Header user={user} />
      <ContactMiddle />
      <Footer />
    </>
  );
}

export default Contact;
