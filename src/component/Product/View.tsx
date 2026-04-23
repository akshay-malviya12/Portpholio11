import { useEffect, useState } from "react";
import { Container, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import Table from "../table/Table";
import type { User } from "../table/types";
import TableData from "../table/Data.json";

const GetProduct = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<User[]>([]);
  const [selectedRow, setSelectedRow] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setData(TableData as User[]);
    setLoading(false);
  }, []);

  const handleAdd = () => navigate("/user/add");
  const handleUpdate = () => {
    if (!selectedRow) return alert("Please select a row first!");
    navigate(`/user/update/${selectedRow.id}`);
  };
  const handleDelete = () => {
    if (!selectedRow) return alert("Please select a row first!");
    alert(`Deleted user ID: ${selectedRow.id}`);
  };

  if (loading) return <h3>Loading...</h3>;

  return (
    <Container fluid className="p-1">
      <Card className="shadow-sm ">
        <Card.Body>
          <Table data={data} selectedRow={selectedRow} setSelectedRow={setSelectedRow} />

          <div className="mt-1 d-flex gap-1 pb-2">
            <Button onClick={handleAdd}>Add</Button>
            <Button onClick={handleUpdate}>Update</Button>
            <Button variant="danger" onClick={handleDelete}>Delete</Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};
export default GetProduct;
