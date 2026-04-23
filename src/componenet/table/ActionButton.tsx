import { Button } from "react-bootstrap";

type Props = {
  onAdd: () => void;
  onUpdate: () => void;
  onDelete: () => void;
};

const ActionButtons = ({ onAdd, onUpdate, onDelete }: Props) => {
  return (
    <div className="mb-3 d-flex gap-2">
      <Button onClick={onAdd}>Add</Button>
      <Button onClick={onUpdate}>Update</Button>
      <Button variant="danger" onClick={onDelete}>
        Delete
      </Button>
    </div>
  );
};

export default ActionButtons;
