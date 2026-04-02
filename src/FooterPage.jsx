import Logo from "./assets/Logo Vector copy.svg";
import "./footer.css";
import Twitter from "./assets/Twitter.svg";
import Facebook from "./assets/Facebook.svg";
import Tiktok from "./assets/Tiktok.svg";
import Instagram from "./assets/Instagram.svg";
export default function FooterPage() {
  return (
    <footer className="footer mt-5">
      <div className="container">
        <div className="row d-flex justify-content-between">
        <div className="left col-4">
          <img src={Logo} alt="Logo" className="logo" />
          <p>
            We are a residential interior design firm located in Portland. Our
            boutique-studio offers more than
          </p>
        </div>
        <div className="center col-4">
            <h2>Services</h2>
            <p>Bonus program</p>
            <p>Gift cards</p>
            <p>Credit and payment</p>
            <p>Service contracts</p>
            <p>Non-cash account</p>
            <p>Payment</p>
        </div>
        <div className="right col-4">
            <h2>Assistance to the buyer</h2>
            <p>Find an order</p>
            <p>Terms of delivery</p>
            <p>Exchange and return of goods</p>
            <p>Guarantee</p>
            <p>Frequently asked questions</p>
            <p>Terms of use of the site</p>
        </div>
        <div className="logos d-flex gap-4">
          <img src={Twitter} alt="Twitter" />
          <img src={Facebook} alt="Facebook" />
          <img src={Tiktok} alt="Tiktok" />
          <img src={Instagram} alt="Instagram" />
        </div>
      </div>
      </div>
    </footer>
  );
}
