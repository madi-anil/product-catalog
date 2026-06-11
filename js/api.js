async function getProducts(){

    const response =
    await fetch(
        "https://fakestoreapi.com/products"
    );

    return await response.json();
}

if(!response.ok){
    throw new Error("Failed to fetch products");
}