import "./heroSection.css";
import iphone14 from "./assets/Iphone 14 pro 1.svg";
import Delivery from "./assets/Delivery.svg";
import Stock from "./assets/Stock.svg";
import Guaranteed from "./assets/Guaranteed.svg";
export default function HeroSection() {
  return (
    <section className="heroSection d-flex align-items-center">
      <div className="container d-flex">
        <div className="left">
          <img src={iphone14} alt="iPhone 14 Pro" className="mt-3" />
        </div>
        <div className="right mt-3">
          <h2>Apple iPhone 14 Pro Max</h2>
          <div className="price d-flex align-items-center gap-2">
            <p className="real">$1399</p>
            <p className="fake">$1499</p>
          </div>
          <p className="lorem">
            Enhanced capabilities thanks toan enlarged display of 6.7 inchesand
            work without rechargingthroughout the day. Incredible photosas in
            weak, yesand in bright lightusing the new systemwith two cameras
          </p>
          <div className="buttons d-flex align-items-center gap-3">
            <button className="button1">Add To Wishlist</button>
            <button className="button2">Add To Cart</button>
          </div>
          <div className="last mt-4 d-flex align-items-center gap-5">
            <div className="first d-flex align-items-center gap-2">
              <img src={Delivery} alt="Delivery" />
              <div className="d-flex flex-column mt-2">
                <p className="mb-0">Free Delivery</p>
                <p className="span">1-2 day </p>
              </div>
            </div>
            <div className="second d-flex align-items-center gap-2">
                <img src={Stock} alt="Stock" />
              <div className="d-flex flex-column mt-2">
                <p className="mb-0">In Stock</p>
                <p className="span">Today</p>
              </div>
            </div>
            <div className="third d-flex align-items-center gap-2">
                <img src={Guaranteed} alt="Guaranteed" />
              <div className="d-flex flex-column mt-2">
                <p className="mb-0">Guaranteed</p>
                <p className="span">1 year</p>
              </div>
            </div>
            <div className="third"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
