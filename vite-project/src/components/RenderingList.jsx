const RenderingList = () => {
  const people = [
    {
      id: 0,
      name: "Creola Katherine Johnson",
      profession: "mathematician",
    },
    {
      id: 1,
      name: "Mario José Molina-Pasquel Henríquez",
      profession: "chemist",
    },
    {
      id: 2,
      name: "Mohammad Abdus Salam",
      profession: "physicist",
    },
    {
      id: 3,
      name: "Percy Lavon Julian",
      profession: "chemist",
    },
    {
      id: 4,
      name: "Subrahmanyan Chandrasekhar",
      profession: "astrophysicist",
    },
  ];

  const filterProfession = people.filter(
    (data) => data.profession === "chemist"
  );
  return (
    <div>
      <h1>Rendering List</h1>
      <ul>
        {filterProfession.map((profession) => (
          <li key={profession.id}>{profession.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default RenderingList;
