import Header from "../components/header.jsx";
import Footer from "../components/footer.jsx";
import AccountTitle from "../components/accountTitle.jsx";
import AccountForm from "../components/accountForm.jsx";

function Account({ user, setUser }) {
  return (
    <>
      <Header user={user} />
      <AccountTitle />
      <AccountForm setUser={setUser}/>
      <Footer />
    </>
  );
}

export default Account;
