import phone from '../assets/images/phone.svg';
import email from '../assets/images/email.svg';
import clock from '../assets/images/clock.svg';

function QuestionsBand() {
    return <>
        <div className="band band-quest">
            <h2>Have Questions?</h2>

            <div className="band-elem">
                <div className="phone-nr">
                    <img src={phone} />
                    <h4>Call us</h4>
                    <p>(555) TUNE-NOW</p>
                </div>
                <div className="phone-nr">
                    <img src={email} />
                    <h4>Email us</h4>
                    <p>info@bimmertune.com</p>
                </div>
                <div className="phone-nr">
                    <img src={clock} />
                    <h4>Hours</h4>
                    <p>Mon-Fri: 9AM-6PM</p>
                    <p>Sat: 10AM-4PM</p>
                </div>
            </div>
        </div>
    </>
}

export default QuestionsBand;