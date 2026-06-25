/**
 * PactumJS client for the restful-booker-platform admin API.
 * Encapsulates the request chaining used by the API+UI integration test:
 *   login -> token  ->  create room  ->  list rooms -> find id  ->  delete by id
 */
const pactum = require('pactum');
const { spec } = pactum;
const { PLATFORM_BASE_URL, ADMIN_CREDENTIALS } = require('../config/constants');

const API = `${PLATFORM_BASE_URL}/api`;

module.exports = {
  /** Authenticate as admin and return the auth token. */
  async login() {
    return spec()
      .post(`${API}/auth/login`)
      .withJson(ADMIN_CREDENTIALS)
      .expectStatus(200)
      .returns('token');
  },

  /** Create a room (test data). Requires the auth token. */
  async createRoom(token, room) {
    await spec()
      .post(`${API}/room`)
      .withHeaders('Cookie', `token=${token}`)
      .withJson(room)
      .expectStatus(200);
  },

  /** Look up a room id by its name, or null if not present. */
  async getRoomIdByName(roomName) {
    const rooms = await spec()
      .get(`${API}/room`)
      .expectStatus(200)
      .returns('rooms');
    const match = rooms.find((r) => r.roomName === roomName);
    return match ? match.roomid : null;
  },

  /** Delete a room by id (cleanup). Requires the auth token. */
  async deleteRoom(token, roomId) {
    await spec()
      .delete(`${API}/room/${roomId}`)
      .withHeaders('Cookie', `token=${token}`)
      .expectStatus(202);
  },
};
