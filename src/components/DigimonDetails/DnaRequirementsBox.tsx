interface DnaRequirementsBoxProps {
  formattedReqs?: string;
}

export function DnaRequirementsBox({ formattedReqs }: DnaRequirementsBoxProps) {
  return (
    <div className="dw-box dw-cut-sm">
      <h4>Requirements</h4>
      {formattedReqs ? (
        formattedReqs.split('\n').map((line, i) => <span key={i} className="dw-meta">{line}</span>)
      ) : (
        <span className="dw-meta">No requirements</span>
      )}
    </div>
  );
}
