import PageTop from './pageTop.jsx'
import PageMiddle from './pageMiddle.jsx'
import Band from './band.jsx'
import PageDown from './pageDown.jsx'
import Container from './container.jsx'
import Tail from './tail.jsx'

function Body() {
    return (
        <>
            <PageTop></PageTop>
            <PageMiddle></PageMiddle>
            <Band></Band>
            <PageDown></PageDown>
            <Container></Container>
            <Tail></Tail>
        </>
    )
}

export default Body; 