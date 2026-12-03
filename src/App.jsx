
import { useEffect, useState } from "react";
import Handlebars from "handlebars";
import "./App.css";

// Register custom helper before the component renders
Handlebars.registerHelper("formatCurrency", function (price) {
  return "$" + Number(price).toFixed(2);
});

// Handlebars template
const productTemplate = `
  <div class="product-card">
    <h2>{{title}}</h2>

    <p class="price">
      Price: {{formatCurrency price}}
    </p>

    <p class="discount">
      Discount: {{discountPercentage}}%
    </p>

    <div class="tags">
      <h3>Product Tags:</h3>

      {{#each tags}}
        <span class="tag {{#if @first}}first-tag{{/if}}">
          {{this}}
        </span>
      {{/each}}
    </div>
  </div>
`;

function App() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products/1")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch product");
        }
        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 className="message">Loading product...</h2>;
  }

  if (error) {
    return <h2 className="message">Error: {error}</h2>;
  }

  // Compile and render only after product data is available
  const template = Handlebars.compile(productTemplate);
  const html = template(product);

  return (
    <div className="app">
      <h1>Product Information</h1>

      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

export default App;
