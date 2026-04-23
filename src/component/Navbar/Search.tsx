import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';


function BrandExample() {
  return (
    <>
      <Form className="d-flex ms-4 pb-sm-2 pb-2">
                  <Form.Control
                    type="search"
                    placeholder="Search"
                    className="me-2 d-none d-lg-block"
                    aria-label="Search"
                  />
                  {/* <Button variant="outline-success">Search</Button> */}
                </Form>
    </>
  );
}

export default BrandExample;