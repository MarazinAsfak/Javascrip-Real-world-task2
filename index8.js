// now here customber oder information
let oderderInformations = [
    {
        OrderID:'ORD-P1002',
        Product: 'Samsung-S26',
        Price: 'LKR 210,000',
        Status:'Order Placed',

    },
    {
        OrderID:'ORD-P1003',
        Product: 'iphone-17',
        Price: 'LKR 220,000',
        Status:'Order Cancelled',

    },
    {
        OrderID:'ORD-P1004',
        Product: 'xiomi',
        Price: 'LKR 100000',
        Status:'Order Prossing',

    },
    {
        OrderID:'ORD-P1002',
        Product: 'Huawei',
        Price: 'LKR 345,000',
        Status:'Order Placed',

    },

]

// here the for of loop 

 for(let oderderInformation of oderderInformations){

    if(oderderInformation.Status == "Order Cancelled"){
    console.log('========================== Cancelled Product Details ===============================');
        console.log(`OrderId : ${oderderInformation.OrderID}`);
        console.log(`Product Name : ${oderderInformation.Product}`);
        console.log(`${oderderInformation.Status}`);
        console.log('=================================================================================');

    }
    else if(oderderInformation.Status == "Order Placed"){
        console.log('========================== Placed Product Details ===============================');
        console.log(`OrderId : ${oderderInformation.OrderID}`);
        console.log(`Product Name : ${oderderInformation.Product}`);
        console.log(`${oderderInformation.Status}`);
        console.log(`Price : ${oderderInformation.Price}`);
        console.log('=================================================================================');

    }
    else if(oderderInformation.Status == "Order Prossing"){
        console.log('========================== Prossing Product Details ===============================');
        console.log(`OrderId : ${oderderInformation.OrderID}`);
        console.log(`Product Name : ${oderderInformation.Product}`);
        console.log(`${oderderInformation.Status}`);
        console.log(`Price : ${oderderInformation.Price}`);
        console.log('=================================================================================');
    }
 }