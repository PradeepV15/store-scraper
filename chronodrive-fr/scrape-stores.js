const axios = require('axios');

let config = {
  method: 'get',
  maxBodyLength: Infinity,
  url: 'https://api.chronodrive.com/v1/sites?size=60',
  headers: { 
    'accept': '*/*', 
    'accept-language': 'en-GB,en-US;q=0.9,en;q=0.8', 
    'cache-control': 'no-cache', 
    'content-type': 'application/json', 
    'origin': 'https://www.chronodrive.com', 
    'pragma': 'no-cache', 
    'priority': 'u=1, i', 
    'referer': 'https://www.chronodrive.com/', 
    'sec-ch-ua': '"Google Chrome";v="131", "Chromium";v="131", "Not_A Brand";v="24"', 
    'sec-ch-ua-mobile': '?0', 
    'sec-ch-ua-platform': '"macOS"', 
    'sec-fetch-dest': 'empty', 
    'sec-fetch-mode': 'cors', 
    'sec-fetch-site': 'same-site', 
    'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', 
    'x-api-key': 'a8cbdb45-7730-4056-9c27-046d55ed7f29'
  }
};

axios.request(config)
.then((response) => {
    const stores=[];
  response.data.content.forEach(store =>stores.push({
      "retailerStoreId": store.id,
    "name": store.name,
    "isDefault": false,
    "postCode": store.location.zipCode,
    "city": store.location.city,
    "address":  store.location.address,
    "state": store.location.region,
    "country": null,
    "shopId": null,
    "shopName":  null,
    "latitude":store.location.geolocation.latitude,
    "longitude":store.location.geolocation.longitude,
  }));
  console.log(JSON.stringify(stores,null,2))
})
.catch((error) => {
  console.log(error);
});
