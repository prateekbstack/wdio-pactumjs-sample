module.exports = {
  elements: {
    // Admin Login
    USERNAME: {
      selector: '#username',
    },
    PASSWORD: {
      selector: '#password',
    },
    LOGIN_BUTTON: {
      selector: '#doLogin',
    },

    // Room Listing — each existing room is rendered as a "roomlisting" row
    // whose text begins with the room name.
    ROOM_ROW: {
      selector: '[data-testid="roomlisting"]',
    },
  },
};
