import { createSlice }                       from '@reduxjs/toolkit';
import { mockConversations, mockMessages }   from '../../utils/mockData';

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    conversations:     mockConversations,
    messages:          mockMessages,
    activeConvId:      null,
    typing:            {},   // { convId: boolean }
  },
  reducers: {
    setActiveConv: (state, { payload }) => { state.activeConvId = payload; },
    sendMessage: (state, { payload: { convId, message } }) => {
      if (!state.messages[convId]) state.messages[convId] = [];
      state.messages[convId].push(message);
      const conv = state.conversations.find((c) => c.id === convId);
      if (conv) { conv.lastMessage = message.text; conv.lastMessageAt = message.createdAt; }
    },
    setTyping: (state, { payload: { convId, isTyping } }) => {
      state.typing[convId] = isTyping;
    },
    markConvRead: (state, { payload: convId }) => {
      const conv = state.conversations.find((c) => c.id === convId);
      if (conv) conv.unread = 0;
    },
  },
});

export const { setActiveConv, sendMessage, setTyping, markConvRead } = chatSlice.actions;
export const selectConversations = (s) => s.chat.conversations;
export const selectMessages      = (convId) => (s) => s.chat.messages[convId] ?? [];
export const selectActiveConvId  = (s) => s.chat.activeConvId;
export const selectTyping        = (convId) => (s) => s.chat.typing[convId] ?? false;
export default chatSlice.reducer;
