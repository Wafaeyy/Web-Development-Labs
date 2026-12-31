const request = require("supertest");
const app = require("./app");

test("health check", async () => {
  const res = await request(app).get("/api/health");
  expect(res.statusCode).toBe(200);
  expect(res.body.status).toBe("ok");
});

test("unknown route gives 404", async () => {
  expect((await request(app).get("/api/missing")).statusCode).toBe(404);
});

test("bad id gives 400", async () => {
  expect((await request(app).patch("/api/books/123/borrow")).statusCode).toBe(400);
});
