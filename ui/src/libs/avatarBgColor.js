export const getAvatarBgColor = () => {
  const colors = [
    "#8E7AB5",
    "#7F669D",
    "#B784B7",
    "#B3A398",
    "#B06161",
    "#776B5D",
    "#FF8080",
    "#618264",
    "#9E9FA5",
    "#116A7B",
    "#545B77",
    "#537188",
  ];
  const randomIndex = Math.floor(Math.random() * colors.length);
  return colors[randomIndex];
};
