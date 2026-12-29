window.alert("hello world");
var sent1="this is the beginning of the string ";
var sent2="this is the end of the string";
var price =10; //price of the item
var tax=0.12; //gst & pst in bc
document.write(sent1+"<br>"+
    "the tax value of this item is: "
    +(tax*price)+"<br>"+sent2); 
    //concatenate 2 variables and calculate tax
