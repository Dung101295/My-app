
const Breadcrumb = ({ items }) => {
  return (
    <ul className="uk-breadcrumb">
      {items.map((item, index) => (
        <li key={index}>
          {index !== items.length - 1 ? (
            <a href="#">{item}</a>
          ) : (
            <span>{item}</span>
          )}
        </li>
      ))}
    </ul>
  );
};

export default Breadcrumb;