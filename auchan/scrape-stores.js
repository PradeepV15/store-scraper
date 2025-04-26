const axios = require("axios");
const existing = [
  {
    storelocation: "hamilton-and-route-33",
    postcode: "43123",
  },
  {
    storelocation: "polaris-giant",
    postcode: "43240",
  },
  {
    storelocation: "gahanna",
    postcode: "43230",
  },
  {
    storelocation: "mccutcheon-and-stelzer",
    postcode: "43219",
  },
];
const stores = [];
const allstore = [];
async function getStores(zipcode) {
  let data = `{\n  "operationName": "GetStores",\n  "variables": {\n    "count": 10000,\n    "storeBrowsingModes": ["pickup", "delivery", "instore"],\n    "zipcode": "${zipcode}"\n  },\n  "query": "query GetStores($zipcode: ZipCode!, $storeBrowsingModes: [BrowsingMode!]) {\\n  stores(\\n    zipcode: $zipcode\\n    storeBrowsingModes: $storeBrowsingModes\\n ) {\\n    edges {\\n      node {\\n        address {\\n          fullAddress\\n          street\\n          city\\n          state\\n          zipcode\\n          location {\\n            lat\\n            lng\\n            __typename\\n          }\\n          __typename\\n        }\\n        availableServices {\\n          delivery\\n          instore\\n          pickup\\n          scanPayGoLegacy\\n          __typename\\n        }\\n        code\\n        currentAvailability {\\n          holidayName\\n          label\\n          status\\n          __typename\\n        }\\n        customerCareNumber\\n        departments {\\n          currentAvailability {\\n            holidayName\\n            label\\n            status\\n            __typename\\n          }\\n          hours {\\n            dayOfWeek\\n            holidayName\\n            label\\n            __typename\\n          }\\n          id\\n          links {\\n            id\\n            label\\n            url\\n            __typename\\n          }\\n          name\\n          phoneNumber {\\n            number\\n            numberWithoutInternationalization\\n            prettyNumber\\n            __typename\\n          }\\n          __typename\\n        }\\n        hours {\\n          dayOfWeek\\n          holidayName\\n          label\\n          __typename\\n        }\\n        id\\n        name\\n        phoneNumber {\\n          number\\n          numberWithoutInternationalization\\n          prettyNumber\\n          __typename\\n        }\\n        slug\\n        timeSlotsSummary {\\n          fulfillmentMethod\\n          nextAvailableAt {\\n            date\\n            time\\n            timestamp\\n            __typename\\n          }\\n          throughDate\\n          __typename\\n        }\\n        __typename\\n      }\\n      __typename\\n    }\\n    __typename\\n  }\\n}"\n}\n`;

  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: "https://core.shop.gianteagle.com/api/v2",
    headers: {
      accept: "application/json, text/plain, */*",
      "accept-language": "en-GB,en-US;q=0.9,en;q=0.8",
      "cache-control": "no-cache",
      "content-type": "application/json;charset=utf-8",
      cookie:
        "_fbp=fb.1.1740724412685.426119488841507887; _gcl_au=1.1.894362743.1740724413; ndp_session_id=36bd06ac-d38d-4f73-8015-62926cc1a88f; _grocery_session_core.shop.gianteagle.com=ffa768dd391da30fd7bb0b71180344a3; _tt_enable_cookie=1; _ttp=01JNFZYBZJ83RBNNX6KFDRJ4AP_.tt.1; _gid=GA1.2.60735167.1741245675; ab.storage.deviceId.80df099d-7c18-4b15-802f-3fc8abd3c2c0=g%3Ab449dc77-b2b3-bbd5-2a9a-9058fde8f0cb%7Ce%3Aundefined%7Cc%3A1740724413229%7Cl%3A1741323636730; ab.storage.sessionId.80df099d-7c18-4b15-802f-3fc8abd3c2c0=g%3Acbaa2873-023a-5e61-11d4-bbb06cf238fe%7Ce%3A1741325917447%7Cc%3A1741323636730%7Cl%3A1741324117447; _uetsid=967a38a0fa5b11efa0b877947f9316de; _uetvid=ee4fe280f59d11ef964d61d7a704c3d7; _ga=GA1.1.280190409.1740724413; _ga_E9D8K6T9D7=GS1.2.1741323637.4.1.1741324118.60.0.0; __gads=ID=1b3315eb8caa59f2:T=1740724415:RT=1741324119:S=ALNI_MY0vHBLeFDYeyDfAiG7CqD5vLc6Lw; __gpi=UID=0000104de5e5e0b9:T=1740724415:RT=1741324119:S=ALNI_MaYbyQYtR4TW2suIyxYX6hwhNqA5w; __eoi=ID=10170eeb982f2aff:T=1740724415:RT=1741324119:S=AA-Afjafbgf3br2urZU7qiLXPKc_; _ga_D7TTJ1WPQE=GS1.1.1741323636.6.1.1741324122.55.0.0; _grocery_session_core.shop.gianteagle.com=ffa768dd391da30fd7bb0b71180344a3",
      origin: "https://www.gianteagle.com",
      pragma: "no-cache",
      priority: "u=1, i",
      referer: "https://www.gianteagle.com/",
      "sec-ch-ua":
        '"Google Chrome";v="131", "Chromium";v="131", "Not_A Brand";v="24"',
      "sec-ch-ua-mobile": "?0",
      "sec-ch-ua-platform": '"macOS"',
      "sec-fetch-dest": "empty",
      "sec-fetch-mode": "cors",
      "sec-fetch-site": "same-site",
      "user-agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      "x-hl-app": "grocery",
      "x-hl-client": "web",
      "x-hl-referrer": "https://www.gianteagle.com/stores",
      "x-hl-request-id": "8b5jdpm8j",
      "x-hl-session-id": "92395BD8-6B6E-483B-79EA-D23AC578F390",
      "x-hl-session-start": "1741323636163",
      "x-hl-version": "b8c0f6b90973cec",
    },
    data: data,
  };

  const response = await axios.request(config).catch((e) => console.error(e));
  const allStores = response.data.data.stores.edges.map((store) => ({
    retailerStoreId: store.node.code,
    name: store.node.name,
    isDefault: false,
    postCode: store.node.address.zipcode,
    city: store.node.address.city,
    address: store.node.address.fullAddress,
    state: store.node.address.state,
    country: "US",
    shopId: null,
    shopName: null,
    latitude: store.node.address.location.lat,
    longitude: store.node.address.location.lng,
  }));
  stores.push(allStores[0]);
  allstore.push(...allStores);
}
async function main() {
  await Promise.all(existing.map((store) => getStores(store.postcode)));

  console.log("Final Stores Data:");
  console.log(JSON.stringify(stores, null, 2));

  console.log("All Stores Data:");
  console.log(JSON.stringify(allstore, null, 2));
}

main();
