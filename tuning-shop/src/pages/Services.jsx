import Header from "../components/header.jsx";
import Footer from "../components/footer.jsx";
import ServicesTitle from "../components/servicesTitle.jsx";
import ServicesBand from "../components/servicesBand.jsx";
import TuningProcess from "../components/tuningProcess.jsx";
import Tail from "../components/tail.jsx";

function Services({ user }) {
  return (
    <>
      <Header user={user}></Header>
      <ServicesTitle></ServicesTitle>
      <ServicesBand></ServicesBand>
      <TuningProcess></TuningProcess>
      <Tail></Tail>
      <Footer></Footer>
    </>
  );
}

export default Services;
