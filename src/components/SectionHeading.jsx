// The short orange bar with a heading under it, used on several sections.
// "children" is whatever you put between <SectionHeading> and </SectionHeading>.
export default function SectionHeading({ children }) {
  return (
    <div className="section-heading">
      <span className="bar" />
      <h2>{children}</h2>
    </div>
  );
}