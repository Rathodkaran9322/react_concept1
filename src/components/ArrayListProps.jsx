function ArrayListProps({ technologies }) {
  const list = Array.isArray(technologies) ? technologies : [];

  return (
    <ul className="list-group">
      {list.map((tech, index) => (
        <li className="list-group-item" key={index}>
          {tech}
        </li>
      ))}
    </ul>
  );
}

export default ArrayListProps