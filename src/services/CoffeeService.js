import axios from "axios";

const BASE_URL = "http://localhost:8080/api/coffee";

class CoffeeService {
  getAllCoffee() {
    return axios.get(BASE_URL);
  }

  addCoffee(coffee) {
    return axios.post(BASE_URL, coffee);
  }
}

export default new CoffeeService();
