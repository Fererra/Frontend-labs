import Header from './components/Header';
import Content from './components/Content';
import Image from './components/Image';
import GoodsCard from './components/GoodsCard';

const img = (name) => `${process.env.PUBLIC_URL}/images/${name}.jpg`;

const goods = [
  { id: 1, name: 'Ноутбук', price: 32999, image: img('laptop') },
  { id: 2, name: 'Смартфон', price: 18499, image: img('phone') },
  { id: 3, name: 'Розумний годинник', price: 6999, image: img('watch') },
  { id: 4, name: 'Фотокамера', price: 24599, image: img('camera') },
  { id: 5, name: 'Планшет', price: 15299, image: img('tablet') },
  { id: 6, name: 'Портативна колонка', price: 1899, image: img('speaker') },
  { id: 7, name: 'Клавіатура', price: 2499, image: img('keyboard') },
];

function App() {
  return (
    <div>
      <section className="container">
        <Header />
        <Content />
        <Image />
      </section>

      <section className="container">
        <div className="gallery">
          {goods.map((item) => (
            <GoodsCard key={item.id} name={item.name} price={item.price} image={item.image} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
