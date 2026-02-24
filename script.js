document.getElementById("loginBtn").addEventListener("click", login);

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    // Demo credentials
    if (username === "admin" && password === "1234") {
        document.getElementById("loginForm").style.display = "none";
        document.getElementById("welcome").style.display = "block";

        const code = `document.addEventListener('copy', (e) => { 
    e.stopImmediatePropagation(); 
    return true; 
}, true);

document.addEventListener('paste', (e) => { 
    e.stopImmediatePropagation();
    return true; 
}, true);`;

        document.getElementById("codeBlock").textContent = code;

        // Enable copy & paste
        document.addEventListener('copy', (e) => { 
            e.stopImmediatePropagation(); 
            return true; 
        }, true);

        document.addEventListener('paste', (e) => { 
            e.stopImmediatePropagation();
            return true; 
        }, true);

    } else {
        error.textContent = "Invalid username or password";
    }
}