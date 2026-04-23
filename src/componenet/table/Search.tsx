import Form from "react-bootstrap/Form";

type SearchProps = {
  value: string;
  onChange: (value: string) => void;
};

const Search = ({ value, onChange }: SearchProps) => {
  return (
    <Form className="d-flex ms-4">
      <Form.Control
        type="search"
        placeholder="Search"
        className="me-2"
        aria-label="Search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </Form>
  );
};

export default Search;
