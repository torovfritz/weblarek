import './scss/styles.scss';
import { LarekApi } from './components/LarekApi';
import { Basket } from './components/Models/Basket';
import { Buyer } from './components/Models/Buyer';
import { ProductCatalog } from './components/Models/ProductCatalog';
import { Api } from './components/base/Api';
import { API_URL } from './utils/constants';
import { apiProducts } from './utils/data';

const catalog = new ProductCatalog();
const basket = new Basket();
const buyer = new Buyer();
const [firstProduct, secondProduct, unavailableProduct] = apiProducts.items;

console.group('Проверка каталога');
catalog.setProducts(apiProducts.items);
console.log('Товары из стартового набора:', catalog.getProducts());
console.log('Товар по id:', catalog.getProductById(firstProduct.id));
console.log('Поиск по неизвестному id:', catalog.getProductById('unknown-id'));
catalog.setSelectedProduct(firstProduct);
console.log('Товар для подробного просмотра:', catalog.getSelectedProduct());
console.groupEnd();

console.group('Проверка корзины');
basket.addItem(firstProduct);
basket.addItem(secondProduct);
basket.addItem(firstProduct);
basket.addItem(unavailableProduct);
console.log('Товары после добавления:', [...basket.getItems()]);
console.log('Первый товар в корзине:', basket.hasItem(firstProduct.id));
console.log('Количество товаров:', basket.getCount());
console.log('Стоимость корзины:', basket.getTotal());
basket.removeItem(firstProduct);
console.log('Товары после удаления первого товара:', [...basket.getItems()]);
basket.clear();
console.log('Количество товаров после очистки:', basket.getCount());
console.log('Стоимость после очистки:', basket.getTotal());
console.groupEnd();

console.group('Проверка данных покупателя');
console.log('Ошибки при пустых данных:', buyer.validate());
buyer.setData({ payment: 'card', address: 'Учебный адрес' });
console.log('Ошибки после заполнения адреса и оплаты:', buyer.validate());
buyer.setData({ email: 'buyer@example.com', phone: '+7 900 000-00-00' });
console.log('Заполненные данные покупателя:', { ...buyer.getData() });
console.log('Ошибки при заполненных данных:', buyer.validate());
buyer.clear();
console.log('Данные после очистки:', buyer.getData());
console.groupEnd();

const larekApi = new LarekApi(new Api(API_URL));

larekApi.getProducts()
  .then(({ items }) => {
    catalog.setProducts(items);
    console.log('Каталог с сервера:', catalog.getProducts());
  })
  .catch((error: unknown) => {
    console.error('Не удалось загрузить каталог:', error);
  });
