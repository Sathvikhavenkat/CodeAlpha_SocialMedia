let posts = JSON.parse(localStorage.getItem("posts")) || [];

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

function addPost() {
    const name = document.getElementById("name").value;
    const content = document.getElementById("postContent").value;

    if (name === "" || content === "") {
        alert("Enter name and content");
        return;
    }

    const post = {
        id: Date.now(),
        name: name,
        content: content,
        likes: 0,
        comments: [],
        time: new Date().toLocaleString()
    };

    posts.unshift(post);
    savePosts();
    displayPosts();

    document.getElementById("postContent").value = "";
}

function likePost(id) {
    const post = posts.find(p => p.id === id);
    post.likes++;
    savePosts();
    displayPosts();
}

function addComment(id) {
    const input = document.getElementById(`comment-${id}`);
    const text = input.value;

    if (text === "") return;

    const post = posts.find(p => p.id === id);
    post.comments.push(text);

    savePosts();
    displayPosts();
}

function deletePost(id){
    posts = posts.filter(p => p.id !== id);
    savePosts();
    displayPosts();
}

function displayPosts() {
    const container = document.getElementById("postsContainer");
    container.innerHTML = "";

    posts.forEach(post => {
        const postDiv = document.createElement("div");
        postDiv.className = "post";

        postDiv.innerHTML = `
            <div class="post-header">
                <div class="avatar">${post.name.charAt(0).toUpperCase()}</div>
                <div>
                    <strong>${post.name}</strong><br>
                    <small>${post.time}</small>
                </div>
            </div>

            <div class="post-content">
                ${post.content}
            </div>

            <div class="post-actions">
                <button onclick="likePost(${post.id})">❤️ ${post.likes}</button>
                <button onclick="deletePost(${post.id})">🗑 Delete</button>
            </div>

            <div class="comments">
                ${post.comments.map(c => `<p>💬 ${c}</p>`).join("")}
                <input id="comment-${post.id}" placeholder="Add a comment">
                <button onclick="addComment(${post.id})">Post</button>
            </div>
        `;

        container.appendChild(postDiv);
    });
}

displayPosts();