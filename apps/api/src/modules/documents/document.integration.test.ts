import request from "supertest"
import { createApp } from "../../app"
import { prisma } from "../../config/prisma"
import { cleanDb } from "../../test-utils/cleanDb"

const app = createApp()

async function setup() {
  await request(app).post("/auth/register").send({ email: "doc@test.com", password: "password123" })
  const login = await request(app).post("/auth/login").send({ email: "doc@test.com", password: "password123" })
  const token = login.body.token as string
  const vehicle = await request(app)
    .post("/vehicles")
    .set("Authorization", `Bearer ${token}`)
    .send({ make: "Renault", model: "Kangoo", year: 2019, currentKm: 80000 })
  return { token, vehicleId: vehicle.body.vehicle.id as string }
}

beforeEach(async () => {
  await cleanDb()
})

afterAll(async () => {
  await cleanDb()
  await prisma.$disconnect()
})

describe("POST /vehicles/:vehicleId/documents", () => {
  it("rejette l'envoi sans authentification", async () => {
    const res = await request(app)
      .post("/vehicles/any-id/documents")
      .attach("file", Buffer.from("%PDF-1.4"), { filename: "facture.pdf", contentType: "application/pdf" })

    expect(res.status).toBe(401)
  })

  it("rejette une requête sans fichier", async () => {
    const { token, vehicleId } = await setup()

    const res = await request(app)
      .post(`/vehicles/${vehicleId}/documents`)
      .set("Authorization", `Bearer ${token}`)

    expect(res.status).toBe(400)
    expect(res.body.error).toBe("FILE_REQUIRED")
  })

  it("rejette un type de fichier non accepté avec une erreur 400", async () => {
    const { token, vehicleId } = await setup()

    const res = await request(app)
      .post(`/vehicles/${vehicleId}/documents`)
      .set("Authorization", `Bearer ${token}`)
      .attach("file", Buffer.from("contenu"), {
        filename: "devis.docx",
        contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      })

    expect(res.status).toBe(400)
    expect(res.body.error).toBe("UNSUPPORTED_FILE_TYPE")
  })

  it("rejette un fichier de plus de 10 Mo avec une erreur 400", async () => {
    const { token, vehicleId } = await setup()

    const res = await request(app)
      .post(`/vehicles/${vehicleId}/documents`)
      .set("Authorization", `Bearer ${token}`)
      .attach("file", Buffer.alloc(10 * 1024 * 1024 + 1), { filename: "gros.pdf", contentType: "application/pdf" })

    expect(res.status).toBe(400)
    expect(res.body.error).toBe("FILE_TOO_LARGE")
  })
})
