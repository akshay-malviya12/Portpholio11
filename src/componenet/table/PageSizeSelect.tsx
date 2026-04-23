type Props = {
  pageSize: number;
  onChange: (size: number) => void;
};

const PageSizeSelect = ({ pageSize, onChange }: Props) => {
  return (
    <select
      className="form-select form-select-sm w-auto"
      value={pageSize}
      onChange={(e) => onChange(Number(e.target.value))}
    >
      {[10, 20, 50, 100].map(v => (
        <option key={v} value={v}>{v}</option>
      ))}
    </select>
  );
};

export default PageSizeSelect;
