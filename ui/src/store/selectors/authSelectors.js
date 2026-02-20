// logged in selector
export const isLoggedinSelector = (state) => {
  return state.auth.isLoggedIn;
};

// userDetail selector
export const userDetailSelector = (state) => {
  return state.auth.user;
};

export const selectUserAvatarColor = (state) => {
  return state.auth.user_avatar_color;
};

////////////////////////////
const selectAuth = (state) => {
  return state.auth;
};

export const selectUser = (state) => {
  return selectAuth(state).user;
};

export const selectIsCancelled = (state) => {
  return selectAuth(state).isCancel;
};

export const selectUserId = (state) => {
  return selectAuth(state).user.id;
};
