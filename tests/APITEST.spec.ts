import test, { expect } from "@playwright/test";



test("feach all the users from the gorest",async({request})=>{

    const responce = await  request.get('https://gorest.co.in/public/v3/users?page[size]=10',{
        headers:{
            'cache-control': 'private, no-cachecontent-type: application/json',
                'etag': 'W/"26f93d36762b2b7ea1b5899550194b95"',
                'link': '</public/v3/users?page%5Bsize%5D=10>; rel="first", </public/v3/users?page%5Bafter%5D=eyJ2IjoiMjAyNi0wMi0xOVQwODo0NTowMFoiLCJpZCI6IjAxOWM3NTEyLWVhZTAtNzZjYS04NjdlLTVmODM3MTk1YTY3NSIsInEiOiJhMWM4YmRlYjg5MzM2ZDlmIn0&page%5Bsize%5D=10>; rel="next"',
                'ratelimit': '"ip";r=119;t=1',
                'ratelimit-policy': '"ip";q=120;w=60',
                'x-request-id': '01a25445-27fb-73ac-b1c9-209bb1c5bffd'

        }
    })
    expect(responce.status()).toBe(200);
    expect(responce.statusText()).toBe('OK');
    console.log(responce.status())
    console.log(responce.statusText())

    const users = await responce.json();

    console.log(users)


});