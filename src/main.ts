import './scss/styles.scss';

import { API_URL } from './utils/constants';
import { cloneTemplate, ensureElement } from './utils/utils';

import { IOrderRequest, IBuyer } from './types/index';

import { Api } from './components/base/Api';
import { LarekApi } from './components/Models/LarekApi';

import { ProductCatalog } from './components/Models/ProductCatalog';
import { Cart } from './components/Models/Cart';
import { Buyer } from './components/Models/Buyer';

import { EventEmitter } from './components/base/Events';

import { Header } from './components/view/Header';
import { Gallery } from './components/view/Gallery';
import { Modal } from './components/view/Modal';
import { CardCatalog } from './components/view/CardCatalog';
import { CardPreview } from './components/view/CardPreview';
import { CardBasket } from './components/view/CardBasket';
import { Basket } from './components/view/Basket';
import { OrderForm } from './components/view/OrderForm';
import { ContactsForm } from './components/view/ContactsForm';
import { Success } from './components/view/Success';

// Инициализация

const events = new EventEmitter();

const api = new Api(API_URL);
const larekApi = new LarekApi(api);

const productCatalog = new ProductCatalog();
const cart = new Cart();
const buyer = new Buyer();

const header = new Header(events, ensureElement<HTMLElement>('.header'));
const gallery = new Gallery(ensureElement<HTMLElement>('.gallery'));
const modal = new Modal(events, ensureElement<HTMLElement>('#modal-container'));

const basketView = new Basket(events, cloneTemplate<HTMLElement>('#basket'));
const orderForm = new OrderForm(events, cloneTemplate<HTMLFormElement>('#order'));
const contactsForm = new ContactsForm(events, cloneTemplate<HTMLFormElement>('#contacts'));
const successView = new Success(events, cloneTemplate<HTMLElement>('#success'));
const previewCard = new CardPreview(events, cloneTemplate<HTMLElement>('#card-preview'));

// Презентер: обработчики событий

// Рендер каталога после загрузки товаров
events.on('products:loaded', () => {
  const cards = productCatalog.getProducts().map((product) => {
    const card = new CardCatalog(cloneTemplate<HTMLElement>('#card-catalog'), {
      onClick: () => events.emit('card:select', { id: product.id }),
    });
    return card.render({
      title: product.title,
      price: product.price,
      image: product.image,
      category: product.category,
    });
  });
  gallery.render({ catalog: cards });
});

// Клик по карточке в каталоге
events.on('card:select', (data: { id: string }) => {
  const product = productCatalog.getProduct(data.id);
  if (product) {
    productCatalog.setSelectedProduct(product);
    events.emit('product:change');
  }
});

// Открытие превью выбранного товара
events.on('product:change', () => {
  const product = productCatalog.getSelectedProduct();
  if (!product) return;

  const hasInCart = cart.hasItem(product.id);
  const isUnavailable = product.price === null;
  const buttonText = isUnavailable
    ? 'Недоступно'
    : hasInCart
    ? 'Удалить из корзины'
    : 'В корзину';

  modal.content = previewCard.render({
    title: product.title,
    price: product.price,
    description: product.description,
    image: product.image,
    category: product.category,
    buttonText,
    buttonDisabled: isUnavailable,
  });
  modal.open();
});

// Кнопка «В корзину» / «Удалить» в превью
events.on('card:action', () => {
  const product = productCatalog.getSelectedProduct();
  if (!product) return;

  if (cart.hasItem(product.id)) {
    cart.removeItem(product);
  } else {
    cart.addItem(product);
  }
  events.emit('cart:change');
  modal.close();
});

// Открытие корзины из шапки
events.on('basket:open', () => {
  modal.content = basketView.render();
  modal.open();
});

// Удаление позиции из корзины
events.on('basket:remove', (data: { id: string }) => {
  const product = productCatalog.getProduct(data.id);
  if (product) {
    cart.removeItem(product);
    events.emit('cart:change');
  }
});

// Перерисовка корзины и счётчика
events.on('cart:change', () => {
  const items = cart.getItems().map((item, index) => {
    const card = new CardBasket(cloneTemplate<HTMLElement>('#card-basket'), {
      onClick: () => events.emit('basket:remove', { id: item.id }),
    });
    return card.render({
      title: item.title,
      price: item.price,
      index: index + 1,
    });
  });

  basketView.render({
    items,
    total: cart.getTotal(),
    buttonDisabled: cart.getCount() === 0,
  });
  header.counter = cart.getCount();
});

// Переход к форме контактов
events.on('order:open', () => {
  modal.content = orderForm.render();
});
events.on('order:submit', () => {
  modal.content = contactsForm.render();
});

// Отправка заказа на сервер
events.on('contacts:submit', () => {
  const buyerData = buyer.getOrderData();
  const order: IOrderRequest = {
    payment: buyerData.payment,
    email: buyerData.email,
    phone: buyerData.phone,
    address: buyerData.address,
    total: cart.getTotal(),
    items: cart.getItems().map((item) => item.id),
  };

  larekApi
    .createOrder(order)
    .then((response) => {
      cart.clearCart();
      buyer.clearBuyer();
      events.emit('cart:change');
      modal.content = successView.render({ total: response.total });
    })
    .catch((error) => console.error('Ошибка при оформлении заказа:', error));
});

// Ввод в поля форм
events.on('form:change', (data: Record<string, string>) => {
  const field = Object.keys(data)[0] as keyof IBuyer;
  const value = data[field];

  if (field === 'payment') buyer.setPayment(value as IBuyer['payment']);
  if (field === 'address') buyer.setAddress(value);
  if (field === 'email') buyer.setEmail(value);
  if (field === 'phone') buyer.setPhone(value);

  events.emit('buyer:change');
});

// Обновление состояния форм по данным покупателя
events.on('buyer:change', () => {
  const errors = buyer.validate();
  const data = buyer.getOrderData();

  orderForm.payment = data.payment;
  orderForm.address = data.address;
  orderForm.valid = !errors.payment && !errors.address;
  orderForm.errors = errors.payment || errors.address || '';

  contactsForm.email = data.email;
  contactsForm.phone = data.phone;
  contactsForm.valid = !errors.email && !errors.phone;
  contactsForm.errors = errors.email || errors.phone || '';
});

// Закрытие модалки
events.on('success:close', () => modal.close());
events.on('modal:close', () => modal.close());

// Старт приложения

cart.clearCart();
buyer.clearBuyer();

larekApi
  .getProducts()
  .then((response) => {
    productCatalog.setProducts(response.items);
    events.emit('products:loaded');
  })
  .catch((error) => console.error('Ошибка при загрузке товаров:', error));