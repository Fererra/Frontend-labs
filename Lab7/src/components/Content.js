import React from 'react';

const colorPairs = [
  { backgroundColor: '#3b74bc', color: '#ffffff' },
  { backgroundColor: '#f5d76e', color: '#333333' },
  { backgroundColor: '#2e8b57', color: '#ffffff' },
  { backgroundColor: '#c0392b', color: '#ffffff' },
  { backgroundColor: '#bee1fc', color: '#1a1a1a' },
];

class Content extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      fifthIndex: -1,
      sixthIndex: -1,
    };
    this.handleFifthClick = this.handleFifthClick.bind(this);
    this.handleSixthClick = this.handleSixthClick.bind(this);
  }

  handleFifthClick() {
    this.setState((state) => ({ fifthIndex: (state.fifthIndex + 1) % colorPairs.length }));
  }

  handleSixthClick() {
    this.setState((state) => ({ sixthIndex: (state.sixthIndex + 1) % colorPairs.length }));
  }

  render() {
    const { fifthIndex, sixthIndex } = this.state;
    const fifthStyle = fifthIndex >= 0 ? colorPairs[fifthIndex] : undefined;
    const sixthStyle = sixthIndex >= 0 ? colorPairs[sixthIndex] : undefined;

    return (
      <main>
        <h3>Мої хобі:</h3>
        <ul className="clickable" style={fifthStyle} onClick={this.handleFifthClick}>
          <li>Тренування в спортзалі</li>
          <li>Формула 1</li>
          <li>Читання книг</li>
          <li>Прогулянки на свіжому повітрі</li>
        </ul>

        <h3 className="clickable" style={sixthStyle} onClick={this.handleSixthClick}>
          Улюблені фільми:
        </h3>
        <ol>
          <li>Одинадцять друзів Оушена</li>
          <li>Дванадцять друзів Оушена</li>
          <li>Тринадцять друзів Оушена</li>
          <li>Вісім подруг Оушена</li>
        </ol>

        <h3>Яремче</h3>
        <p>
          Яремче — це перлина Карпат і найвідоміший туристичний кліматичний курорт Прикарпаття, що
          розташований у мальовничій улоговині між горами на березі річки Прут. Місто зачаровує
          своїми ландшафтами, кришталево чистим гірським повітрям, традиційною гуцульською
          архітектурою та знаменитим каскадним водоспадом Пробій.
        </p>
      </main>
    );
  }
}

export default Content;
