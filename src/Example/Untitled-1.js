<Form.Group controlId="avatar" className="mb-3">
  <Form.Label>Upload Avatar</Form.Label>

  <Form.Control
    type="file"
    accept="image/png, image/jpeg"
    onChange={handleFileChange}
  />

  {error && <small className="text-danger">{error}</small>}

  {preview && (
    <img
      src={preview}
      alt="Preview"
      style={{ width: 80, height: 80, marginTop: 10, borderRadius: "50%" }}
    />
  )}
</Form.Group>
const [preview, setPreview] = useState(null);
const [error, setError] = useState("");

const handleFileChange = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    setError("Only image files allowed");
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    setError("Max size 2MB");
    return;
  }

  setError("");
  setPreview(URL.createObjectURL(file));
};


// 🟢 USER PROFILE – Order Details Component (Company Standard)

// User ko sirf uske orders dikhne chahiye.

// 🔹 Section 1: Summary Cards (Top Area)

// Total Orders

// Pending Orders

// Completed Orders

// Cancelled Orders

// Total Spent 💰

// Example:

// Total Orders: 12
// Pending: 3
// Completed: 9
// Cancelled: 1
// Total Spent: ₹48,500

// 🔹 Section 2: Recent Orders (Table Format)
// Order ID	Date	Items	Amount	Status	Action
// #1021	12 Jan 2026	2	₹4,000	Delivered	View
// #1020	10 Jan 2026	1	₹2,500	Pending	Track
// 🔹 Section 3: Buttons (Must Have)

// 🔍 View Order Details

// 📄 Download Invoice

// ❌ Cancel Order (only if pending)

// 🔁 Return Request (if delivered)

// Aur jo tumne bola:

// "View All Order Details" button

// Bilkul hona chahiye — ye ek dedicated /orders page pe redirect karega.

// 🔵 ADMIN PROFILE – Order Details Component

// Admin ko sabhi users ke orders dikhne chahiye.

// 🔹 Admin Summary

// Total Orders (All Users)

// Pending Orders

// Completed Orders

// Cancelled Orders

// Total Revenue 💰

// Today Orders

// 🔹 Admin Order Table (Advanced)
// Order ID	User	Email	Amount	Payment	Status	Date	Action

// Actions:

// Update Status

// View Full Details

// Refund

// Delete

// 🏢 Company Standard UI Flow (Very Important)

// Profile Page Structure:

// ---------------------------------
// | Profile Tabs                  |
// ---------------------------------
// | User Info                     |
// | Security                      |
// | Payment Methods               |
// | Orders (Summary + Recent 5)   |
// ---------------------------------


// Orders Component:

// Show only last 5 orders

// "View All Orders" button

// Pagination in full page

// Filters (Date / Status)

// 🎯 Extra Professional Touch

// User Side:

// Order Timeline (Placed → Shipped → Delivered)

// Payment method icon

// Delivery address preview

// Estimated delivery date

// Admin Side:

// Revenue graph

// Status change dropdown

// Search by order ID

// Filter by date range 