function calculateTaxTotal() {
  var price = 50;
  var taxRate = 0.12;
  var tax = price * taxRate;

  document.getElementById("tax_result").innerHTML =
    "tax total：$" + tax; 
}