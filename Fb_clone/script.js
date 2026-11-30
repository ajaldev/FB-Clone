

const posts = [

    {
        id: 1,
        username: "Ajal",
        time: "2 hours ago",
        content: "Had a wonderful day with friends!"
    },

    {
        id: 2,
        username: "Dev",
        time: "3 hours ago",
        content: "Learning JavaScript is interesting!"
    },

    {
        id: 3,
        username: "Jishnu",
        time: "5 hours ago",
        content: "Enjoying my weekend!"
    },

    {
        id: 4,
        username: "vijayan",
        time: "Yesterday",
        content: "Beautiful memories with family."
    },

    {
        id: 5,
        username: "kumar",
        time: "Yesterday",
        content: "Working on my new frontend project!"
    }

];




const postsContainer = document.getElementById("posts-container");

// disply post code

function displayPosts() {

    postsContainer.innerHTML = "";

    posts.forEach(function(post) {

        const postHTML = `

            <article class="post-card">

                <div class="post-header">

                    <div class="post-avatar">
                        ${post.username.charAt(0).toUpperCase()}
                    </div>

                    <div class="post-user-info">

                        <h3>${post.username}</h3>

                        <span>${post.time}</span>

                    </div>

                </div>


                <div class="post-content">

                    <p>${post.content}</p>

                </div>


                <div class="post-actions">

                    <button type="button" class="like-btn">
                        👍 Like
                    </button>

                    <button type="button" class="comment-btn">
                        💬 Comment
                    </button>

                    <button type="button" class="share-btn">
                        ↗ Share
                    </button>

                </div>

            </article>

        `;

        postsContainer.innerHTML += postHTML;

    });

}




displayPosts();

console.log("Five posts displayed successfully!");


// dark and theme effect


const themeToggle = document.getElementById("theme-toggle");



let savedTheme = localStorage.getItem("theme") || "light";

document.documentElement.setAttribute("data-theme", savedTheme);



themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";

// Toggle theme

themeToggle.addEventListener("click", function() {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);

    localStorage.setItem("theme", newTheme);

    themeToggle.textContent = newTheme === "dark" ? "☀️" : "🌙";

});