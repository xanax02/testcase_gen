export const renderCandidateDetails = (data) => {
  if (!data) return <p>No candidate data available.</p>;
  if ("error_file" in data || "error_msg" in data) {
    return (
      <div>
        {data.error_file && <p>{data.error_file}</p>}
        {data.error_msg && <p>{data.error_msg}</p>}
      </div>
    );
  } else {
    return (
      <div className="candidate-details">
        <p className="candidate-name">
          <strong>Candidate Name :</strong> {data.candidateName}
        </p>
        <p>
          <strong>Rating (out of 10) :</strong> {data.rating}
        </p>
        <p className="rating-explanation">
          <strong>Rating Explanation :</strong> {data.ratingExplanation}
        </p>
        <p>
          <strong>Red Flags :</strong>
        </p>
        {data?.redFlags?.length > 0 ? (
          <>
            <ul>
              {data?.redFlags?.map((flag, idx) => (
                <li key={idx}>{flag}</li>
              ))}
            </ul>
          </>
        ) : (
          <p>No red flags identified.</p>
        )}
      </div>
    );
  }
};
