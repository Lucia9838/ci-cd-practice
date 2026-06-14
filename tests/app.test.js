const request = require("supertest");
const app = require("../src/app");

describe("API tests", () => {
  test("GET /health returns status ok", async () => {
    const res = await request(app).get("/health");

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  test("POST /todos creates a todo", async () => {
    const res = await request(app)
      .post("/todos")
      .send({ title: "Learn CI/CD" });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("Learn CI/CD");
    expect(res.body.completed).toBe(false);
  });

  test("POST /todos without title returns 400", async () => {
    const res = await request(app)
      .post("/todos")
      .send({});

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe("Title is required");
  });
});