import { Button, Card } from "react-bootstrap";

function PaymentSection() {
  const savedCards = [
    { id: 1, cardType: "Visa", last4: "4242" },
    { id: 2, cardType: "Master card", last4: "1111" }
    
  ];

  return (
    <Card
  className="p-3 mb-2 mt-2 d-flex flex-column card-fixed"
  
>
  <h4 className="text-center fw-bold fs-6 mb-3">Payment Methods</h4>

  <div className="flex-grow-1 overflow-auto">
    {savedCards.map((card) => (
      <div
        key={card.id}
        className="d-flex align-items-center justify-content-between border rounded p-1 mb-2"
      >
        <div className="fw-medium small" style={{ fontSize: "11px" }}
>
        {card.cardType} **** {card.last4}
        </div>

        <Button
          variant="outline-danger"
          size="sm"
          className="px-1 py-0 small"
        >
          Remove
        </Button>
      </div>
    ))}
  </div>

  <div className="text-center mt-1">
    <Button
      variant="primary"
      className="w-100 w-md-75 w-lg-50"
    >
      Add New Card
    </Button>
  </div>
</Card>


  );
}

export default PaymentSection;