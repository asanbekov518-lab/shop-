
import React, { useMemo, useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Пуховик Essential",
    category: "Куртки",
    price: 5900,
    oldPrice: 7200,
    color: "Чёрный",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85",
    description: "Тёплый объёмный пуховик на каждый день. Удобный крой и минималистичный дизайн."
  },
  {
    id: 2,
    name: "Куртка Urban",
    category: "Куртки",
    price: 4900,
    oldPrice: 5600,
    color: "Коричневый",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85",
    description: "Стильная куртка в городском стиле. Подойдёт для повседневных образов."
  },
  {
    id: 3,
    name: "Жилетка Basic",
    category: "Жилетки",
    price: 3200,
    oldPrice: null,
    color: "Бежевый",
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=85",
    description: "Лёгкая утеплённая жилетка с удобными карманами."
  },
  {
    id: 4,
    name: "Худи Minimal",
    category: "Худи",
    price: 2800,
    oldPrice: 3400,
    color: "Серый",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85",
    description: "Мягкое худи свободного кроя. Комфортная базовая вещь."
  },
  {
    id: 5,
    name: "Пальто Classic",
    category: "Пальто",
    price: 6800,
    oldPrice: null,
    color: "Кремовый",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85",
    description: "Элегантное пальто лаконичного дизайна для прохладной погоды."
  },
  {
    id: 6,
    name: "Брюки Wide",
    category: "Брюки",
    price: 2600,
    oldPrice: null,
    color: "Чёрный",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85",
    description: "Свободные брюки с удобной посадкой и универсальным силуэтом."
  },
  {
    id: 7,
    name: "Свитшот Daily",
    category: "Худи",
    price: 2400,
    oldPrice: 2900,
    color: "Молочный",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85",
    description: "Удобный базовый свитшот для повседневной носки."
  },
  {
    id: 8,
    name: "Жилет Street",
    category: "Жилетки",
    price: 3500,
    oldPrice: null,
    color: "Графитовый",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85",
    description: "Практичная модель в современном стиле."
  }
];

const categories = ["Все", "Куртки", "Жилетки", "Пальто", "Худи", "Брюки"];

function Icon({ name, size = 21 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    heart: <path d="M20.8 8.8c0 5.5-8.8 11-8.8 11S3.2 14.3 3.2 8.8A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z" />,
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    trash: <><path d="M4 7h16M10 11v6M14 11v6M5 7l1 14h12l1-14M9 7V4h6v3" /></>,
    check: <path d="m5 12 4 4L19 6" />
  };

  return <svg {...common}>{paths[name]}</svg>;
}

export default function App() {
  const [category, setCategory] = useState("Все");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [sort, setSort] = useState("default");
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "" });
  const [orderSent, setOrderSent] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory = category === "Все" || product.category === category;
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (sort === "cheap") result.sort((a, b) => a.price - b.price);
    if (sort === "expensive") result.sort((a, b) => b.price - a.price);

    return result;
  }, [category, search, sort]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      if (found) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
    setSelectedProduct(null);
    setCartOpen(true);
  };

  const changeQuantity = (id, amount) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + amount } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const scrollToCatalog = () => {
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    setMobileMenu(false);
  };

  const submitOrder = (event) => {
    event.preventDefault();
    if (!customer.name || !customer.phone || !customer.address || cart.length === 0) return;
    setOrderSent(true);
    setCart([]);
  };

  const favoriteProducts = products.filter((product) => favorites.includes(product.id));

  return (
    <div className="site">
      <header className="sticky-header">
        <div className="announcement">
          БЕСПЛАТНАЯ ДОСТАВКА ПО БИШКЕКУ ПРИ ЗАКАЗЕ ОТ 10 000 СОМ
        </div>

        <div className="navbar">
          <a className="logo" href="#home" onClick={() => setMobileMenu(false)}>
            Nossa_shop<span>.kg</span>
          </a>

          <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
            <button onClick={scrollToCatalog}>Каталог</button>
            <a href="#about" onClick={() => setMobileMenu(false)}>О нас</a>
            <a href="#contacts" onClick={() => setMobileMenu(false)}>Контакты</a>
          </nav>

          <div className="nav-actions">
            <button
              className="icon-button"
              aria-label="Поиск"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Icon name="search" />
            </button>
            <button
              className="icon-button count-button"
              aria-label="Избранное"
              onClick={() => setFavoritesOpen(true)}
            >
              <Icon name="heart" />
              {favorites.length > 0 && <span className="count">{favorites.length}</span>}
            </button>
            <button
              className="icon-button count-button"
              aria-label="Корзина"
              onClick={() => setCartOpen(true)}
            >
              <Icon name="bag" />
              {cartCount > 0 && <span className="count">{cartCount}</span>}
            </button>
            <button
              className="icon-button mobile-menu-button"
              aria-label="Меню"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="search-panel">
            <Icon name="search" />
            <input
              autoFocus
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
              }}
              placeholder="Найти одежду..."
            />
            <button onClick={() => { setSearch(""); setSearchOpen(false); }}>
              <Icon name="close" />
            </button>
          </div>
        )}
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow">НОВАЯ КОЛЛЕКЦИЯ 2026</div>
            <h1>НАЙДИТЕ<br />СВОЙ <span>СОБСТВЕННЫЙ<br />СТИЛЬ</span></h1>
            <p>Современная одежда для тех, кто выбирает комфорт и индивидуальность.</p>
            <button className="dark-button" onClick={scrollToCatalog}>
              Смотреть коллекцию <Icon name="arrow" size={18} />
            </button>
          </div>
          <div className="hero-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85"
              alt="Одежда из новой коллекции"
            />
            <div className="hero-image-caption">NOSSA / NEW SEASON</div>
          </div>
          <div className="hero-number">01 — 2026</div>
        </section>

        <section className="benefits">
          <div><span>01</span><strong>Качество</strong><small>Материалы и детали</small></div>
          <div><span>02</span><strong>Стиль</strong><small>Актуальные коллекции</small></div>
          <div><span>03</span><strong>Доставка</strong><small>По всему Бишкеку</small></div>
        </section>

        <section className="catalog-section" id="catalog">
          <div className="section-heading">
            <div>
              <div className="eyebrow">NOSSA SHOP / 2026</div>
              <h2>НАША КОЛЛЕКЦИЯ</h2>
            </div>
            <p>Выбирай вещи, которые<br />подчёркивают твой стиль.</p>
          </div>

          <div className="catalog-controls">
            <div className="category-list">
              {categories.map((item) => (
                <button
                  key={item}
                  className={category === item ? "category active" : "category"}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="default">Сначала популярные</option>
              <option value="cheap">Сначала дешевле</option>
              <option value="expensive">Сначала дороже</option>
            </select>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image" onClick={() => setSelectedProduct(product)}>
                  <img src={product.image} alt={product.name} loading="lazy" />
                  {product.oldPrice && <span className="sale-label">SALE</span>}
                  <button
                    className={favorites.includes(product.id) ? "favorite active" : "favorite"}
                    aria-label="Добавить в избранное"
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleFavorite(product.id);
                    }}
                  >
                    <Icon name="heart" />
                  </button>
                  <button
                    className="quick-add"
                    onClick={(event) => {
                      event.stopPropagation();
                      addToCart(product);
                    }}
                  >
                    В корзину <Icon name="plus" size={16} />
                  </button>
                </div>
                <div className="product-info" onClick={() => setSelectedProduct(product)}>
                  <div className="product-category">{product.category}</div>
                  <h3>{product.name}</h3>
                  <div className="product-bottom">
                    <strong>{product.price.toLocaleString("ru-RU")} сом</strong>
                    {product.oldPrice && <del>{product.oldPrice.toLocaleString("ru-RU")} сом</del>}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-state">Ничего не найдено. Попробуй изменить поиск.</div>
          )}
        </section>

        <section className="promo">
          <div className="promo-image">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85"
              alt="Коллекция Nossa Shop"
            />
          </div>
          <div className="promo-copy">
            <div className="eyebrow">ТВОЙ СТИЛЬ — ТВОИ ПРАВИЛА</div>
            <h2>МЕНЬШЕ ЛИШНЕГО.<br />БОЛЬШЕ СТИЛЯ.</h2>
            <p>Собирай образы, в которых тебе комфортно каждый день.</p>
            <button className="light-button" onClick={scrollToCatalog}>
              Перейти в каталог <Icon name="arrow" size={18} />
            </button>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="eyebrow">О НАШЕМ МАГАЗИНЕ</div>
          <h2>ОДЕЖДА, КОТОРАЯ<br />ГОВОРИТ ЗА ТЕБЯ.</h2>
          <p>
            Nossa_shop.kg — пространство современного стиля.
            Мы выбираем удобные и актуальные вещи, которые легко сочетать
            и приятно носить каждый день.
          </p>
        </section>
      </main>

      <footer id="contacts">
        <a className="logo footer-logo" href="#home">Nossa_shop<span>.kg</span></a>
        <div>
          <strong>КОНТАКТЫ</strong>
          <p>Бишкек, Кыргызстан</p>
          <p>Instagram: @nossa_shop.kg</p>
        </div>
        <div className="footer-bottom">© 2026 NOSSA SHOP. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</div>
      </footer>

      {selectedProduct && (
        <div className="overlay" onClick={() => setSelectedProduct(null)}>
          <div className="product-modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)}>
              <Icon name="close" />
            </button>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <div className="modal-info">
              <div className="eyebrow">{selectedProduct.category}</div>
              <h2>{selectedProduct.name}</h2>
              <p>{selectedProduct.description}</p>
              <div className="modal-color">Цвет: {selectedProduct.color}</div>
              <strong className="modal-price">{selectedProduct.price.toLocaleString("ru-RU")} сом</strong>
              <button className="dark-button full-button" onClick={() => addToCart(selectedProduct)}>
                Добавить в корзину <Icon name="bag" size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {(cartOpen || favoritesOpen || checkoutOpen) && (
        <div className="overlay drawer-overlay" onClick={() => {
          setCartOpen(false);
          setFavoritesOpen(false);
          setCheckoutOpen(false);
        }}>
          <aside className="drawer" onClick={(event) => event.stopPropagation()}>
            <div className="drawer-heading">
              <h2>{checkoutOpen ? "ОФОРМЛЕНИЕ" : favoritesOpen ? "ИЗБРАННОЕ" : "КОРЗИНА"}</h2>
              <button className="icon-button" onClick={() => {
                setCartOpen(false);
                setFavoritesOpen(false);
                setCheckoutOpen(false);
              }}>
                <Icon name="close" />
              </button>
            </div>

            {orderSent ? (
              <div className="success-state">
                <Icon name="check" size={36} />
                <h3>ЗАКАЗ ПРИНЯТ!</h3>
                <p>Спасибо за покупку. Мы скоро свяжемся с вами.</p>
                <button className="dark-button full-button" onClick={() => {
                  setOrderSent(false);
                  setCheckoutOpen(false);
                  setCartOpen(false);
                }}>Продолжить покупки</button>
              </div>
            ) : checkoutOpen ? (
              <form className="checkout-form" onSubmit={submitOrder}>
                <p>Заполни данные для доставки заказа.</p>
                <label>Ваше имя<input required value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} placeholder="Имя" /></label>
                <label>Номер телефона<input required type="tel" value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} placeholder="+996 ___ ___ ___" /></label>
                <label>Адрес доставки<input required value={customer.address} onChange={(e) => setCustomer({ ...customer, address: e.target.value })} placeholder="Улица, дом, квартира" /></label>
                <div className="drawer-total"><span>К оплате</span><strong>{cartTotal.toLocaleString("ru-RU")} сом</strong></div>
                <button className="dark-button full-button" type="submit">Подтвердить заказ</button>
              </form>
            ) : favoritesOpen ? (
              <div className="drawer-items">
                {favoriteProducts.length === 0 ? (
                  <div className="empty-state">В избранном пока ничего нет.</div>
                ) : favoriteProducts.map((product) => (
                  <div className="drawer-item" key={product.id}>
                    <img src={product.image} alt={product.name} />
                    <div className="drawer-item-info">
                      <strong>{product.name}</strong>
                      <span>{product.price.toLocaleString("ru-RU")} сом</span>
                      <button onClick={() => addToCart(product)}>Добавить в корзину</button>
                    </div>
                    <button className="remove-button" onClick={() => toggleFavorite(product.id)}>
                      <Icon name="close" size={17} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div className="drawer-items">
                  {cart.length === 0 ? (
                    <div className="empty-state">Твоя корзина пока пуста.</div>
                  ) : cart.map((item) => (
                    <div className="drawer-item" key={item.id}>
                      <img src={item.image} alt={item.name} />
                      <div className="drawer-item-info">
                        <strong>{item.name}</strong>
                        <span>{item.price.toLocaleString("ru-RU")} сом</span>
                        <div className="quantity">
                          <button onClick={() => changeQuantity(item.id, -1)}><Icon name="minus" size={15} /></button>
                          <span>{item.quantity}</span>
                          <button onClick={() => changeQuantity(item.id, 1)}><Icon name="plus" size={15} /></button>
                        </div>
                      </div>
                      <button className="remove-button" onClick={() => changeQuantity(item.id, -item.quantity)}>
                        <Icon name="trash" size={17} />
                      </button>
                    </div>
                  ))}
                </div>
                {cart.length > 0 && (
                  <div className="drawer-footer">
                    <div className="drawer-total"><span>Итого</span><strong>{cartTotal.toLocaleString("ru-RU")} сом</strong></div>
                    <button className="dark-button full-button" onClick={() => setCheckoutOpen(true)}>
                      Оформить заказ <Icon name="arrow" size={18} />
                    </button>
                  </div>
                )}
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
