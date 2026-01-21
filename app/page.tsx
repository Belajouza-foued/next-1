"use client";

export default function page() {
  const cards = [
    {
      id: 1,
      title: "Web Design",
      desc: "Interfaces modernes et responsives",
      image: "images/bird.jpg.jpg",
    },
    {
      id: 2,
      title: "Frontend",
      desc: "React, Next.js, performance",
      image: "images/cake.jpg.jpg",
    },
    {
      id: 3,
      title: "Backend",
      desc: "API, sécurité, bases de données",
      image: "images/tree.jpg.jpg",
    },
  ];

  return (
    <main style={{ padding: "40px" }}>
      <h1 style={{ textAlign: "center" }}>Home Page</h1>

      <div
        style={{
          display: "flex",
          gap: "30px",
          justifyContent: "center",
          marginTop: "40px",
          flexWrap: "wrap",
        }}
      >
        {cards.map((card) => (
          <div
            key={card.id}
            style={{
              width: "260px",
              height: "320px",
              borderRadius: "15px",
              overflow: "hidden",
              position: "relative",
              cursor: "pointer",
              boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
            }}
            className="card"
          >
            <img
              src={card.image}
              alt={card.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.5s",
              }}
              className="card-img"
            />

            {/* Overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.6)",
                color: "#fff",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                opacity: 0,
                transition: "opacity 0.4s",
                textAlign: "center",
                padding: "20px",
              }}
              className="card-overlay"
            >
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CSS hover */}
      <style jsx>{`
        .card:hover .card-img {
          transform: scale(1.1);
        }

        .card:hover .card-overlay {
          opacity: 1;
        }
      `}</style>
    </main>
  );
}
