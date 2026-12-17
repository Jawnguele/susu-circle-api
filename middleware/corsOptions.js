// CLIENT_URL can hold several addresses, separated by commas.
const DEV_CLIENT = "http://localhost:5173";

export const corsOptions = {
  origin: (process.env.CLIENT_URL || DEV_CLIENT)
    .split(",")
    .map((url) => url.trim().replace(/\/$/, "")),
};
