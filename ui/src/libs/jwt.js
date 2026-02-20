export const encodeData = (data) => {
  const sign = require("jwt-encode");
  let jwtToken = sign(data, "secret");
  localStorage.setItem("token", jwtToken);
};
