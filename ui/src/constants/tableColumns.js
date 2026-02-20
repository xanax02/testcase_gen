export const commonColumns = [
  {
    title: "Title",
    dataIndex: "title",
  },
  {
    title: "Description",
    dataIndex: "description",
  },
];
export const testcaseColumns = [
  {
    title: "Input",
    dataIndex: "input",
  },
  {
    title: "Expected Output",
    dataIndex: "exp_output",
  },
];

export const userStoryAppColumns = [
  {
    title: "Expected Output",
    dataIndex: "exp_output",
  },
];

export const userStoryColumns = [
  {
    title: "Precondition",
    dataIndex: "precondition",
  },
  {
    title: "Test Steps",
    dataIndex: "test_steps",
  },
];
export const resumeRatingColumns = [
  {
    title: <strong style={{ fontSize: "16px" }}>Pros</strong>,
    dataIndex: "pros",
    render: (pros) => (
      <ul className="custom-list" style={{ fontSize: "15px" }}>
        {Array.isArray(pros) &&
          pros.map((pro, index) => <li key={index}>{pro}</li>)}
      </ul>
    ),
  },
  {
    title: <strong style={{ fontSize: "16px" }}>Cons</strong>,
    dataIndex: "cons",
    render: (cons) => (
      <ul className="custom-list" style={{ fontSize: "15px" }}>
        {Array.isArray(cons) &&
          cons.map((con, index) => <li key={index}>{con}</li>)}
      </ul>
    ),
  },
];
