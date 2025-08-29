
const SchemeList = ({ schemes }) => {
  return (
    <div className="scheme-list">
      {schemes.length === 0 ? (
        <p>No schemes found.</p>
      ) : (
        schemes.map((scheme) => (
          <div key={scheme.id} className="scheme-card">
            <h3>{scheme.name}</h3>
            <p><strong>Sector:</strong> {scheme.sector}</p>
            <p><strong>State:</strong> {scheme.state}</p>
            <a href={scheme.link} target="_blank" rel="noreferrer">Learn More</a>
          </div>
        ))
      )}
    </div>
  );
};

export default SchemeList;
