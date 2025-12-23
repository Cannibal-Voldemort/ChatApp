import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchMessages } from "../api/messageApi";

export const getMessages = createAsyncThunk(
  "chat/history",
  async ({ token, userId }) => {
    const res = await fetchMessages(token, userId);
    return res.data;
  }
);

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    selectedUser: null,
    messages: [],
    typingUser: null,
  },
  reducers: {
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
      localStorage.setItem("selectedUser", JSON.stringify(action.payload));
    },
    addMessage(state, action) {
      state.messages.push(action.payload);
    },
    setTyping(state, action) {
      state.typingUser = action.payload;
    },
    stopTyping(state) {
      state.typingUser = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getMessages.fulfilled, (state, action) => {
      state.messages = action.payload;
    });
  },
});

export const { setSelectedUser, addMessage, setTyping, stopTyping } =
  chatSlice.actions;
export default chatSlice.reducer;
