interface IUserPayload {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: "admin" | "customer";
}

export default IUserPayload
