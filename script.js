// State
let posts = [];
let editingId = null;

// DOM Elements
const blogForm = document.getElementById("blogForm");
const titleInput = document.getElementById("title");
const titleError = document.getElementById("titleError");
const contentInput = document.getElementById("content");
const contentError = document.getElementById("contentError");
const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");
const postsList = document.getElementById("postsList");

// Add localStorage and renderPosts()
function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}
function loadPosts() {
    const storedPosts = localStorage.getItem("posts");
    if (storedPosts) {
        posts = JSON.parse(storedPosts);
    }
}

function renderPosts() {
    postsList.innerHTML = "";

    if (posts.length === 0) {
        postsList.innerHTML = "<p>No posts yet. Start by adding a new post!</p>";
        return;
    }

    for (let i = 0; i < posts.length; i++) {
        const currentPost = posts[i];
        const postDiv = document.createElement("div");
        postDiv.className = "post";

        postDiv.innerHTML = `
            <h3>${currentPost.title}</h3>
            <p>${currentPost.content}</p>
            <small>${currentPost.timestamp}</small>
            <button type="button" onclick="startEdit('${currentPost.id}')">Edit</button>
            <button type="button" onclick="deletePost('${currentPost.id}')">Delete</button>`;

        postsList.appendChild(postDiv);
    }
}

// Validate form
function validateForm(title, content) {
    titleError.textContent = "";
    contentError.textContent = "";
    let isValid = true;

    if (title.trim() === "") {
        titleError.textContent = "Please Enter a title. ";
        isValid = false;
    }
    if (content.trim() === "") {
        contentError.textContent = "Please Enter post content. ";
        isValid = false;
    }

    return isValid;
}

// Reset form
function resetForm() {
    blogForm.reset();
    titleError.textContent = "";
    contentError.textContent = "";
    editingId = null;
    submitButton.textContent = "Publish Post";
    if (cancelButton) {
        cancelButton.style.display = "none";
    }
}

// Create a new post or update an existing one
blogForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = titleInput.value;
    const content = contentInput.value;

    if (!validateForm(title, content)) {
        return;
    }

    if (editingId === null) {
        const newPost = {
            id: String(Date.now()),
            title: title.trim(),
            content: content.trim(),
            timestamp: new Date().toLocaleString()
        };
        posts.unshift(newPost);
    } else {
        for (let i = 0; i < posts.length; i++) {
            if (posts[i].id === editingId) {
                posts[i].title = title.trim();
                posts[i].content = content.trim();
                break;
            }
        }
    }

    savePosts();
    renderPosts();
    resetForm();
});

// Load a post into the form when edit is clicked
function startEdit(id) {
    for (let i = 0; i < posts.length; i++) {
        if (posts[i].id === id) {
            editingId = id;
            titleInput.value = posts[i].title;
            contentInput.value = posts[i].content;
            titleError.textContent = "";
            contentError.textContent = "";
            submitButton.textContent = "Save Changes";
            if (cancelButton) {
                cancelButton.style.display = "inline-block";
            }
            titleInput.focus();
            break;
        }
    }
}

if (cancelButton) {
    cancelButton.addEventListener("click", resetForm);
}

// Delete a post
function deletePost(id) {
    const remainingPosts = [];
    for (let i = 0; i < posts.length; i++) {
        if (posts[i].id !== id) {
            remainingPosts.push(posts[i]);
        }
    }
    posts = remainingPosts;

    if (editingId === id) {
        resetForm();
    }

    savePosts();
    renderPosts();
}
loadPosts();
renderPosts();
