const axios = require('axios');

let config = {
  method: 'get',
  maxBodyLength: Infinity,
  url: 'https://storefrontgateway.shoprite.com/api/near/40.7127753/-74.0059728/20000/30000/stores',
  headers: { 
    'accept': 'application/json, text/plain, */*', 
    'accept-language': 'en-GB,en-US;q=0.9,en;q=0.8', 
    'cache-control': 'no-cache', 
    'cookie': '__cfruid=e9d9472e532e74d04ba675927bd84bda849096bf-1745824978; _ga=GA1.1.1355348477.1745824988; _clck=1up4ekx%7C2%7Cfvg%7C0%7C1944; __cf_bm=cSmCwl_2g8_FwRKSVLtNtHZ8j7uFkEZqFEY6PkdDAow-1745833930-1.0.1.1-SMpUjJgJB6VXPv23FVelBWkTTOCEZ21JZBuGo.xeGN0ltwKzU6UmlnZMzXD6UNQF9.kpTdSALJzBsfhLa7O53Kls2YeTGIsJJQYDixwOndzPieTy_ePa6D.5klkimW7B; OptanonAlertBoxClosed=2025-04-28T10:06:35.733Z; OptanonConsent=isGpcEnabled=0&datestamp=Mon+Apr+28+2025+15%3A36%3A36+GMT%2B0530+(India+Standard+Time)&version=202409.2.0&browserGpcFlag=0&isIABGlobal=false&hosts=&landingPath=NotLandingPage&groups=C0001%3A1%2CC0003%3A1%2CC0004%3A1%2CC0002%3A1%2CC0005%3A1&AwaitingReconsent=false&geolocation=IN%3BTN; cf_clearance=lnMP7ZUGDqs2B1lkHXM_tEAHxg6oGzWGRe.Ksitimws-1745834796-1.2.1.1-Sut1rv11LLbnfTDsCZ3TNOua2D7EMPpXi0yufveDPcH.ZfubcTieEMYqb.KLI9MXbiPgg._SaPiMsqeIodiXdIJIHGlYFAMgEfCKpHZVDi_S3qCGe2TGJYs7Qmh7yhtJlVQyPe6FzkLO6KHInMfKQB.ggCWviB0zzSXa62H88zzN2IvJox1DTjMjbYTcUdBdKG0I8iSHPYQn4Jst4LdymRACTuzSwMzuE9Gcp8VFqd3rlsus98gDrF_bwoKaQgt4b4MwFiYmykLgAysjJZTOV2qHK_0rnYBwmeRE.wTWMRJFzH.GSS1gn8gsoqQInzVXd9Xh7xdzZ9JsBg9Ii8CcZFDcKakfLzL27MwehKMdmf4; _ga_F6CZGHNDZ7=GS1.1.1745833936.3.1.1745834799.0.0.0; _clsk=k55pfw%7C1745834800627%7C2%7C1%7Cw.clarity.ms%2Fcollect; _ga_J7H5215LEX=GS1.1.1745833936.3.1.1745834804.0.0.0', 
    'origin': 'https://www.shoprite.com', 
    'pragma': 'no-cache', 
    'priority': 'u=1, i', 
    'referer': 'https://www.shoprite.com/', 
    'sec-ch-ua': '"Google Chrome";v="131", "Chromium";v="131", "Not_A Brand";v="24"', 
    'sec-ch-ua-mobile': '?0', 
    'sec-ch-ua-platform': '"macOS"', 
    'sec-fetch-dest': 'empty', 
    'sec-fetch-mode': 'cors', 
    'sec-fetch-site': 'same-site', 
    'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', 
    'x-correlation-id': 'ed04f651-7fb8-4899-ae9c-fb2f006a34e5', 
    'x-customer-address-latitude': '40.7127753', 
    'x-customer-address-longitude': '-74.0059728', 
    'x-customer-session-id': 'https://www.shoprite.com|ce321279-5675-4b9c-891e-c246834b4eff', 
    'x-shopping-mode': '11111111-1111-1111-1111-111111111111', 
    'x-site-host': 'https://www.shoprite.com', 
    'x-site-location': 'HeadersBuilderInterceptor'
  }
};

axios.request(config)
.then((response) => {
  console.log(JSON.stringify(response.data,null,2));
})
.catch((error) => {
  console.log(error);
});
