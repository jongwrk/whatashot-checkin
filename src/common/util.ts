export const convDateTime = (dt: Date) => {
  const formatter = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Seoul",
  });

  return formatter.format(dt);
};
