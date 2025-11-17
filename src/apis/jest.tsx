// // ...existing code...
// import apiClient from "../apiClient";
// import { apiRequest } from "../apiRequest";

// jest.mock("../apiClient", () => ({
//   get: jest.fn(),
//   post: jest.fn(),
//   put: jest.fn(),
//   patch: jest.fn(),
//   delete: jest.fn(),
// }));

// const mockedClient = apiClient as jest.Mocked<typeof apiClient>;

// describe("apiRequest wrapper", () => {
//   beforeEach(() => {
//     jest.clearAllMocks();
//   });

//   test("get returns response data", async () => {
//     mockedClient.get.mockResolvedValueOnce({ data: { ok: true, payload: { id: 1 } } } as any);

//     const res = await apiRequest.get<{ ok: boolean; payload: { id: number } }>("/test");
//     expect(res.ok).toBe(true);
//     expect(res.payload.id).toBe(1);
//     expect(mockedClient.get).toHaveBeenCalledWith("/test", expect.any(Object));
//   });

//   test("post sets JSON content type by default", async () => {
//     mockedClient.post.mockResolvedValueOnce({ data: { success: true } } as any);

//     await apiRequest.post("/items", { name: "x" });
//     expect(mockedClient.post).toHaveBeenCalledWith(
//       "/items",
//       { name: "x" },
//       expect.objectContaining({
//         headers: expect.objectContaining({ "Content-Type": "application/json" }),
//       })
//     );
//   });

//   test("errors are normalized for axios errors", async () => {
//     const axiosErr = {
//       isAxiosError: true,
//       message: "Not Found",
//       response: { status: 404, data: { error: "not found" } },
//     };
//     mockedClient.get.mockRejectedValueOnce(axiosErr);

//     await expect(apiRequest.get("/missing")).rejects.toMatchObject({
//       message: "Not Found",
//       status: 404,
//       data: { error: "not found" },
//       isAxios: true,
//     });
//   });

//   test("non-axios errors are normalized to message", async () => {
//     mockedClient.get.mockRejectedValueOnce(new Error("boom"));

//     await expect(apiRequest.get("/err")).rejects.toMatchObject({ message: "boom" });
//   });
// });
// // ...existing code...