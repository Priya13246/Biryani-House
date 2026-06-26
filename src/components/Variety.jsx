import React from 'react'
import eggImage from "../images/egg.png";
import muttonImage from "../images/mutton.png";
import paneerImage from "../images/paneer.png";
import vegImage from "../images/veg.png";
import shbImage from "../images/shb.png";
import prawnsImage from "../images/prawns.png";
import cdbImage from "../images/cdb.png";
import fishImage from "../images/fish.png";
import ctbImage from "../images/chickentb.png";
import mbImage from "../images/mb.png";
import paneertbImage from "../images/paneertb.png";
import mushroomImage from "../images/mushroom.png";
import kbImage from "../images/kb.png";
import ccbImage from "../images/ccb.png";
import lucknowImage from "../images/lucknow.png";

const biryaniVarieties = [
  {
    id: 1,
    title: "Chicken Dum Biryani",
    type: "Non-Veg",
    price: 199,
    rating: 4.8,
    image: cdbImage,
  },
  {
    id: 2,
    title: "Mutton Biryani",
    type: "Non-Veg",
    price: 299,
    rating: 4.9,
    image: muttonImage,
  },
  {
    id: 3,
    title: "Egg Biryani",
    type: "Non-Veg",
    price: 149,
    rating: 4.5,
    image: eggImage,
  },
  {
    id: 4,
    title: "Paneer Biryani",
    type: "Veg",
    price: 179,
    rating: 4.6,
    image: paneerImage,
  },
  {
    id: 5,
    title: "Veg Biryani",
    type: "Veg",
    price: 129,
    rating: 4.4,
    image: vegImage,
  },
  {
    id: 6,
    title: "Special Hyderabadi Biryani",
    type: "Non-Veg",
    price: 249,
    rating: 4.9,
    image: shbImage,
  },
  {
  id: 7,
  title: "Prawns Biryani",
  type: "Non-Veg",
  price: 329,
  rating: 4.7,
  image: prawnsImage,
},
{
  id: 8,
  title: "Fish Biryani",
  type: "Non-Veg",
  price: 289,
  rating: 4.6,
  image: fishImage,
},
{
  id: 9,
  title: "Chicken Tikka Biryani",
  type: "Non-Veg",
  price: 279,
  rating: 4.8,
  image: ctbImage,
},
{
  id: 10,
  title: "Mughlai Biryani",
  type: "Non-Veg",
  price: 349,
  rating: 4.9,
  image: mbImage,
},
{
  id: 11,
  title: "Paneer Tikka Biryani",
  type: "Veg",
  price: 229,
  rating: 4.7,
  image: paneertbImage,
},
{
  id: 12,
  title: "Mushroom Biryani",
  type: "Veg",
  price: 199,
  rating: 4.5,
  image: mushroomImage,
},
{
  id: 13,
  title: "Kashmiri Biryani",
  type: "Veg",
  price: 249,
  rating: 4.8,
  image: kbImage,
},
{
  id: 14,
  title: "Chettinad Chicken Biryani",
  type: "Non-Veg",
  price: 319,
  rating: 4.8,
  image: ccbImage,
},
{
  id: 15,
  title: "Lucknowi Biryani",
  type: "Non-Veg",
  price: 369,
  rating: 4.9,
  image: lucknowImage,
},
];

function Variety() {
  return (
    <div
      className="container-fluid py-5"
      style={{ backgroundColor: "#121212", minHeight: "100vh", color: "#fff" }}
    >
      <div className="container">
        <div className="text-center mb-5">
          <span className="badge bg-warning text-dark px-3 py-2 mb-3">
            Our Menu
          </span>
          <h1 className="fw-bold">
          Biryani House's <span className="text-warning">Varieties</span>
          </h1>
          <p className="text-light-emphasis">
            Explore our delicious range of veg and non-veg biryanis.
          </p>
        </div>

        <div className="row g-4">
          {biryaniVarieties.map((item) => (
            <div className="col-md-6 col-lg-4" key={item.id}>
              <div className="card bg-dark text-white border-0 shadow-lg h-100">
                <img
                  src={item.image}
                  className="card-img-top"
                  alt={item.title}
                  style={{ height: "230px", objectFit: "cover" }}
                />

                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span
                      className={`badge ${
                        item.type === "Veg" ? "bg-success" : "bg-danger"
                      }`}
                    >
                      {item.type === "Veg" ? "🟢 Veg" : "🔴 Non-Veg"}
                    </span>

                    <span className="text-warning">⭐ {item.rating}</span>
                  </div>

                  <h4 className="fw-bold">{item.title}</h4>

                  <p className="text-light-emphasis">
                    Freshly prepared with aromatic basmati rice, rich spices,
                    and authentic biryani flavors.
                  </p>

                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <h5 className="text-warning mb-0">₹{item.price}</h5>
                    <button className="btn btn-warning btn-sm">
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-5 p-4 rounded-4 text-center"
          style={{ backgroundColor: "#1e1e1e" }}
        >
          <h3 className="text-warning fw-bold">Taste the Royal Flavor 🍛</h3>
          <p className="text-light-emphasis mb-0">
            From spicy chicken biryani to rich veg biryani, every plate is made
            with love at Biryani House.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Variety;