const form = document.querySelector("#form");
const rows = document.querySelector("#rows");
const search = document.querySelector("#search");
const message = document.querySelector("#message");
let editing = null;

async function call(path = "", method = "GET", body) {
  const res = await fetch(`/api/books${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

async function run(action) {
  message.textContent = "";
  try {
    await action();
    await load();
  } catch (err) {
    message.textContent = err.message;
  }
}

function button(label, onClick) {
  const b = document.createElement("button");
  b.textContent = label;
  b.onclick = onClick;
  return b;
}

async function load() {
  const books = await call(`?search=${encodeURIComponent(search.value)}`);
  rows.replaceChildren(...books.map((book) => {
    const tr = document.createElement("tr");
    const free = `${book.totalCopies - book.borrowed} / ${book.totalCopies}`;
    for (const value of [book.title, book.author, book.genre, book.year, free]) {
      tr.insertCell().textContent = value;
    }
    tr.insertCell().append(
      button("Borrow", () => run(() => call(`/${book._id}/borrow`, "PATCH"))),
      button("Return", () => run(() => call(`/${book._id}/return`, "PATCH"))),
      button("Edit", () => {
        editing = book._id;
        for (const key of ["title", "author", "genre", "year", "totalCopies"]) {
          form.elements[key].value = book[key];
        }
        document.querySelector("#save").textContent = "Save changes";
      }),
      button("Delete", () => confirm("Delete this book?") && run(() => call(`/${book._id}`, "DELETE")))
    );
    return tr;
  }));
}

form.onsubmit = (e) => {
  e.preventDefault();
  run(async () => {
    const body = Object.fromEntries(new FormData(form));
    await call(editing ? `/${editing}` : "", editing ? "PUT" : "POST", body);
    form.reset();
  });
};
form.onreset = () => {
  editing = null;
  document.querySelector("#save").textContent = "Add book";
};
search.oninput = () => run(async () => {});
run(async () => {});
