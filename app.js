async function register() {

    const username =
        document.getElementById("username").value;

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                email,
                password
            })
        }
    );

    const data = await response.json();

    alert(data.message);
}

async function login() {

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        }
    );

    const data = await response.json();

    localStorage.setItem(
        "token",
        data.token
    );

    localStorage.setItem(
        "username",
        data.user.username
    );

    console.log(data);

    alert("Login Successful");

    window.location.href = "http://127.0.0.1:5500/frontend/feed.html";
}
async function createPost() {

    const content =
        document.getElementById("content").value;

    const username =
        localStorage.getItem("username");

    const response = await fetch(
        "http://localhost:5000/api/posts",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                userId: "demo-user",
                username,
                content
            })
        }
    );

    const data = await response.json();

    alert(data.message);

    document.getElementById("content").value = "";

    loadPosts();
}

async function loadPosts() {

    const response = await fetch(
        "http://localhost:5000/api/posts"
    );

    const posts = await response.json();

    const postsDiv =
        document.getElementById("posts");

    postsDiv.innerHTML = "";

    posts.forEach(post => {

        postsDiv.innerHTML += `
            <div class="post">
                <h3>${post.username}</h3>

                <p>${post.content}</p>

                <p>❤️ Likes: ${post.likes}</p>

                <button onclick="likePost('${post._id}')">
                    Like
                </button>

                <hr>
            </div>
        `;
    });
}

async function likePost(postId) {

    await fetch(
        `http://localhost:5000/api/posts/${postId}/like`,
        {
            method: "PUT"
        }
    );

    loadPosts();
}

function logout() {

    localStorage.removeItem("token");

    localStorage.removeItem("username");

    window.location.href = "login.html";
}

window.onload = loadPosts;