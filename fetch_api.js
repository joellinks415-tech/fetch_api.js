// TODO: Store the API's base URL in a constant
const BASE_URL =  "https://matthew-dean-brown.github.io/lifechoices_api/"; // <-- Replace with your actual LMS URL

// TODO: Use fetch() with .then() to get all books and log them to the console
fetch(`${BASE_URL}/books`)
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
  })
  .then((data) => {
    console.log("All books (.then):", data);
  })
  .catch((error) => {
    console.error("Failed to fetch books:", error.message);
  });

// TODO: Rewrite the same request as an async function using async/await
// TODO: Check response.ok and throw an error if the request fails
// TODO: Wrap your requests in try...catch and log a friendly error message
async function getAllBooks() {
  try {
    const response = await fetch(`${BASE_URL}/books`);

    if (!response.ok) {
      throw new Error(`Could not fetch books (Status: ${response.status})`);
    }

    const books = await response.json();
    console.log("All books (async/await):", books);
  } catch (error) {
    console.error("Oops! Something went wrong while getting the books:", error.message);
  }
}

// TODO: Fetch a single book by its id and log its title and year using a template literal
// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
// TODO: Wrap your requests in try...catch and log a friendly error message
async function getBookById(id) {
  try {
    const response = await fetch(`${BASE_URL}/books/${id}`);

    if (!response.ok) {
      throw new Error(`Book with ID ${id} was not found (Status: ${response.status})`);
    }

    const book = await response.json();
    // Note: Check your API's exact property names (e.g., book.year or book.publishedYear)
    console.log(`Book Details: "${book.title}" was published in ${book.year}.`);
  } catch (error) {
    console.error(`Error fetching book #${id}:`, error.message);
  }
}

// TODO: Fetch the authors and the members at the same time using Promise.all()
async function getAuthorsAndMembers() {
  try {
    const [authorsResponse, membersResponse] = await Promise.all([
      fetch(`${BASE_URL}/authors`),
      fetch(`${BASE_URL}/members`)
    ]);

    if (!authorsResponse.ok || !membersResponse.ok) {
      throw new Error("Failed to fetch authors or members.");
    }

    const [authors, members] = await Promise.all([
      authorsResponse.json(),
      membersResponse.json()
    ]);

    console.log("Authors:", authors);
    console.log("Members:", members);
  } catch (error) {
    console.error("Oops! Unable to load authors and members:", error.message);
  }
}

// --- Execute the async functions ---
getAllBooks();
getBookById(4); // Valid test
getBookById(999); // Error handling test
getAuthorsAndMembers();
