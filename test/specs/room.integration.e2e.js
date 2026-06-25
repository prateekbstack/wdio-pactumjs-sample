const { expect } = require('@wdio/globals');
const bookingApi = require('../../utils/booking-api');
const { AdminPage } = require('../pageobjects/admin.page');
const { ADMIN_CREDENTIALS } = require('../../config/constants');

/**
 * End-to-end integration: API generates test data, the UI validates it, and the
 * API cleans up afterwards.
 *
 *   1. API  — log in (token), create a room, then list rooms to capture its id
 *   2. UI   — log into the admin panel and confirm the room is listed
 *   3. API  — delete the room and confirm it is gone
 */
describe('Integration: API creates a room, UI validates it, API cleans up', () => {
  const room = {
    roomName: `QA-${Date.now()}`,
    type: 'Double',
    accessible: true,
    description: 'Created by the API+UI integration test',
    image: '/images/room1.jpg',
    roomPrice: 120,
    features: ['WiFi'],
  };

  let token;
  let roomId;

  before(async () => {
    // 1. API: authenticate and generate test data (token -> create -> find id).
    token = await bookingApi.login();
    await bookingApi.createRoom(token, room);
    roomId = await bookingApi.getRoomIdByName(room.roomName);
    expect(roomId).not.toBeNull();
  });

  it('shows the API-created room in the admin UI', async () => {
    // 2. UI: validate the data created via the API is visible in the UI.
    await AdminPage.open();
    await AdminPage.login(ADMIN_CREDENTIALS.username, ADMIN_CREDENTIALS.password);

    expect(await AdminPage.isRoomListed(room.roomName)).toBe(true);
  });

  after(async () => {
    // 3. API: clean up the test data and confirm removal (runs even on failure).
    if (roomId) {
      await bookingApi.deleteRoom(token, roomId);
      expect(await bookingApi.getRoomIdByName(room.roomName)).toBeNull();
    }
  });
});
