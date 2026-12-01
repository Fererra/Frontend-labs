function GoodsCard(props) {
  return (
    <div className="goods-card">
      <img src={props.image} alt={props.name} className="goods-card__img" />
      <h3 className="goods-card__name">{props.name}</h3>
      <p className="goods-card__price">{props.price.toLocaleString('uk-UA')} грн</p>
    </div>
  );
}

export default GoodsCard;
