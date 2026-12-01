import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

import snakePlantImg from './assets/plants/snake-plant.svg';
import spiderPlantImg from './assets/plants/spider-plant.svg';
import peaceLilyImg from './assets/plants/peace-lily.svg';
import bostonFernImg from './assets/plants/boston-fern.svg';
import rubberPlantImg from './assets/plants/rubber-plant.svg';
import arecaPalmImg from './assets/plants/areca-palm.svg';

import lavenderImg from './assets/plants/lavender.svg';
import jasmineImg from './assets/plants/jasmine.svg';
import rosemaryImg from './assets/plants/rosemary.svg';
import mintImg from './assets/plants/mint.svg';
import lemonBalmImg from './assets/plants/lemon-balm.svg';
import eucalyptusImg from './assets/plants/eucalyptus.svg';

import aloeVeraImg from './assets/plants/aloe-vera.svg';
import chamomileImg from './assets/plants/chamomile.svg';
import calendulaImg from './assets/plants/calendula.svg';
import echinaceaImg from './assets/plants/echinacea.svg';
import tulsiImg from './assets/plants/tulsi.svg';
import goldenPothosImg from './assets/plants/golden-pothos.svg';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image: snakePlantImg,
        description:
          'Produces oxygen at night and thrives on minimal watering in nearly any light.',
        cost: '$15',
      },
      {
        name: 'Spider Plant',
        image: spiderPlantImg,
        description:
          'Graceful arching variegated foliage that naturally filters indoor air toxins.',
        cost: '$12',
      },
      {
        name: 'Peace Lily',
        image: peaceLilyImg,
        description:
          'Elegant white spathe blooms paired with glossy green leaves that remove mold spores.',
        cost: '$18',
      },
      {
        name: 'Boston Fern',
        image: bostonFernImg,
        description:
          'Lush, feathery fronds that boost indoor humidity and freshen living spaces.',
        cost: '$16',
      },
      {
        name: 'Rubber Plant',
        image: rubberPlantImg,
        description:
          'Bold, glossy burgundy-green leaves that absorb airborne pollutants effortlessly.',
        cost: '$22',
      },
      {
        name: 'Areca Palm',
        image: arecaPalmImg,
        description:
          'Tropical feathered fronds that add airy warmth while acting as a natural humidifier.',
        cost: '$25',
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        name: 'Lavender',
        image: lavenderImg,
        description:
          'Calming floral scent known to ease stress and promote restful sleep.',
        cost: '$20',
      },
      {
        name: 'Jasmine',
        image: jasmineImg,
        description:
          'Sweet, star-shaped blossoms that fill sunny rooms with an uplifting evening aroma.',
        cost: '$18',
      },
      {
        name: 'Rosemary',
        image: rosemaryImg,
        description:
          'Invigorating pine-like fragrance great for focus, windowsills, and culinary use.',
        cost: '$15',
      },
      {
        name: 'Mint',
        image: mintImg,
        description:
          'Crisp, cooling leaves ideal for fresh herbal teas and energizing indoor corners.',
        cost: '$12',
      },
      {
        name: 'Lemon Balm',
        image: lemonBalmImg,
        description:
          'Bright citrus-scented foliage that uplifts mood and refreshes your home.',
        cost: '$14',
      },
      {
        name: 'Eucalyptus',
        image: eucalyptusImg,
        description:
          'Silvery coin-shaped leaves with a clean, spa-like camphor aroma.',
        cost: '$21',
      },
    ],
  },
  {
    category: 'Medicinal & Low Maintenance Plants',
    plants: [
      {
        name: 'Aloe Vera',
        image: aloeVeraImg,
        description:
          'Soothing gel-filled succulent leaves ideal for skin care and sunny spots.',
        cost: '$14',
      },
      {
        name: 'Chamomile',
        image: chamomileImg,
        description:
          'Cheerful daisy-like flowers prized for gentle calming herbal infusions.',
        cost: '$13',
      },
      {
        name: 'Calendula',
        image: calendulaImg,
        description:
          'Vibrant golden blossoms celebrated for skin-soothing botanical balms.',
        cost: '$15',
      },
      {
        name: 'Echinacea',
        image: echinaceaImg,
        description:
          'Striking purple coneflowers traditionally valued for wellness support.',
        cost: '$17',
      },
      {
        name: 'Tulsi (Holy Basil)',
        image: tulsiImg,
        description:
          'Revered aromatic herb used in soothing teas to support balance and vitality.',
        cost: '$16',
      },
      {
        name: 'Golden Pothos',
        image: goldenPothosImg,
        description:
          'Resilient trailing vines with heart-shaped marbled leaves for effortless care.',
        cost: '$14',
      },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  useEffect(() => {
    const synced = {};
    cartItems.forEach((item) => {
      synced[item.name] = true;
    });
    setAddedToCart(synced);
  }, [cartItems]);

  const totalCartQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleHomeClick = (e) => {
    e.preventDefault();
    if (onHomeClick) {
      onHomeClick();
    }
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    if (e) e.preventDefault();
    setShowCart(false);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prevState) => ({
      ...prevState,
      [plant.name]: true,
    }));
  };

  return (
    <div>
      <nav className="navbar" aria-label="Primary navigation">
        <button
          type="button"
          className="navbar-brand"
          onClick={handleHomeClick}
        >
          <div className="navbar-logo" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 21V10M12 10C12 6 15.5 3 20 3C20 7.5 17 11 12 10ZM12 13C12 9 8.5 6 4 6C4 10.5 7 14 12 13Z"
                stroke="#2d6a4f"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="navbar-title">
            <h3>Paradise Nursery</h3>
            <span>Where Green Meets Serenity</span>
          </div>
        </button>

        <div className="navbar-links">
          <a href="#home" className="nav-link" onClick={handleHomeClick}>
            Home
          </a>
          <a
            href="#plants"
            className={`nav-link ${!showCart ? 'active' : ''}`}
            onClick={handlePlantsClick}
          >
            Plants
          </a>
          <a
            href="#cart"
            className="cart-link"
            onClick={handleCartClick}
            aria-label={`Shopping cart with ${totalCartQuantity} items`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span>Cart</span>
            <span className="cart-quantity-badge">{totalCartQuantity}</span>
          </a>
        </div>
      </nav>

      {!showCart ? (
        <main className="product-grid">
          {plantsArray.map((categoryGroup) => (
            <section key={categoryGroup.category} className="category-section">
              <div className="category-heading">
                <h2>{categoryGroup.category}</h2>
              </div>
              <div className="product-list">
                {categoryGroup.plants.map((plant) => {
                  const isAdded = Boolean(addedToCart[plant.name]);
                  return (
                    <article key={plant.name} className="product-card">
                      <h3 className="product-title">{plant.name}</h3>
                      <img
                        className="product-image"
                        src={plant.image}
                        alt={plant.name}
                      />
                      <div className="product-price">{plant.cost}</div>
                      <p className="product-description">{plant.description}</p>
                      <button
                        type="button"
                        className={`product-button ${
                          isAdded ? 'added-to-cart' : ''
                        }`}
                        disabled={isAdded}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {isAdded ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </main>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
