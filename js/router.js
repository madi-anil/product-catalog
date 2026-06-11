function router() {

    const hash = window.location.hash;

    if (hash === "#products") {

        loadProducts();

    } else {

        document.getElementById("app").innerHTML = `
            <div class="home">

             <h2> Welcome to Product Catalog SPA</h2>

                
 
                <img
                    src="https://cdn.vectorstock.com/i/500p/00/68/namaste-hands-gesture-icon-vector-31650068.jpg"
                    alt="Namaste"
                    class="welcome-icon"
                >

            
            </div>
        `;
    }
}

window.addEventListener("load", router);
window.addEventListener("hashchange", router);