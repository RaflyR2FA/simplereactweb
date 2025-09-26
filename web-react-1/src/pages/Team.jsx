function Team() {
  const teamMembers = [
    {
      name: "Rina",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      specialist: "Novel",
    },
    {
      name: "Budi",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      specialist: "Komik",
    },
    {
      name: "Andi",
      image: "https://randomuser.me/api/portraits/men/46.jpg",
      specialist: "Sains",
    },
  ];

  return (
    <section className="container py-5">
      <h2 className="text-center mb-4">Tim Kami</h2>
      <div className="row text-center">
        {teamMembers.map((member, idx) => (
          <div className="col-lg-4" key={idx}>
            <img
              src={member.image}
              className="bd-placeholder-img rounded-circle mb-3"
              alt={member.name}
            />
            <h4>{member.name}</h4>
            <p className="text-body-secondary">Spesialis {member.specialist}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Team;
