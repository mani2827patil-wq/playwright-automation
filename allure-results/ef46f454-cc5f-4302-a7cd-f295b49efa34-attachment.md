# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api.spec.ts >> API test with POST request
- Location: tests/api.spec.ts:18:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: undefined
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | 
  3  | 
  4  | test('API test', async ({request}) => {
  5  | 
  6  | const response= await request.get('https://jsonplaceholder.typicode.com/posts/1');
  7  | expect(response.status()).toBe(200);
  8  |  const responseBody= await response.json();
  9  |  console.log("GetData: ", responseBody);
  10 | expect(responseBody.id).toBe(1);
  11 | expect(responseBody.userId).toBe(1);
  12 | expect(responseBody.title).toBe('sunt aut facere repellat provident occaecati excepturi optio reprehenderit');
  13 | expect(responseBody.body).toBe('quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto');
  14 | 
  15 | });
  16 | 
  17 | 
  18 | test('API test with POST request', async ({request}) => {
  19 | const postData = await request.post('https://jsonplaceholder.typicode.com/posts',
  20 | {
  21 | data: {
  22 |     title: 'Playwright API Testing',
  23 |     body: 'Testing POST request with Playwright',
  24 |     userId: 1
  25 |   }
  26 | }
  27 | );
  28 | expect(postData.status()).toBe(201);
  29 | const responseBody = await postData.json();
  30 | console.log('PostData: ', responseBody);
> 31 | expect(responseBody.status).toBe(201);
     |                             ^ Error: expect(received).toBe(expected) // Object.is equality
  32 | expect(responseBody.title).toBe('Playwright API Testing');
  33 | expect(responseBody.body).toBe('Testing POST request with Playwright');
  34 | expect(responseBody.userId).toBe(1);
  35 | 
  36 | 
  37 | 
  38 | 
  39 | 
  40 | });
```