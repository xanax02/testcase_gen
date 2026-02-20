export const routes = {
  ROOT: "/app",
  CHATBOT: {
    NEW_CHAT: "/cb/new",
    CONVERSATION: "/cb/:id",
    PATH: "/cb/",
  },
  TESTCASE_GENERATION: {
    NEW_CHAT: "/chat/new",
    CONVERSATION: "/chat/:id",
    PATH: "/chat/",
    NEW_SWAGGER_CHAT: "/swagger-apispecification/",
    SWAGGER_CONVERSATION: "/swagger-apispecification/:id",
  },
  TESTCODE_GENERATION: {
    NEW_CHAT: "/tc/new",
    CONVERSATION: "/tc/:id",
    PATH: "/tc/",
  },
  RESUME_RATING: {
    NEW_CHAT: "/resume/new",
    CONVERSATION: "/resume/response",
    PATH: "/resume/",
  },
  INTERVIEW_QUESTION: {
    NEW_CHAT: "/interview/new",
    CONVERSATION: "/interview/question",
    PATH: "/interview/",
  },
  USER_STORY: {
    NEW_CHAT: "/us/new",
    CONVERSATION: "/us/:id",
    PATH: "/us/",
  },
};
