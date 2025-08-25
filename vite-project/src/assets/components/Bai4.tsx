import React, { useState } from "react";

const Bai4: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [submittedProgress, setSubmittedProgress] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Ngăn reload trang
    setSubmittedProgress(progress);
  };

  return (
    <div>
      <h2>
        Tiến độ hoàn thành:{" "}
        {submittedProgress !== null ? `${submittedProgress} %` : "%"}
      </h2>

      <form onSubmit={handleSubmit}>
        <label>
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
          />
        </label>
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Bai4;