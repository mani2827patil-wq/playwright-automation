import {test, expect} from '@playwright/test';
import { title } from 'process';


test('API test', async ({request}) => {

const response= await request.get('https://jsonplaceholder.typicode.com/posts/1');
expect(response.status()).toBe(200);
 const responseBody= await response.json();
 console.log("GetData: ", responseBody);
expect(responseBody.id).toBe(1);
expect(responseBody.userId).toBe(1);
expect(responseBody.title).toBe('sunt aut facere repellat provident occaecati excepturi optio reprehenderit');
expect(responseBody.body).toBe('quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto');

});


test('API test with POST request', async ({request}) => {
const postData = await request.post('https://jsonplaceholder.typicode.com/posts',
{
data: {
    title: 'Playwright API Testing',
    body: 'Testing POST request with Playwright',
    userId: 1
  }
}
);
expect(postData.status()).toBe(201);
const responseBody = await postData.json();
console.log('PostData: ', responseBody);
  expect(postData.status()).toBe(201);
expect(responseBody.title).toBe('Playwright API Testing');
expect(responseBody.body).toBe('Testing POST request with Playwright');
expect(responseBody.userId).toBe(1);


});

test('API test with PUT request', async ({request}) => {

const putResponse = await request.put('https://jsonplaceholder.typicode.com/posts/1',
{
    data: {
        id: 1,
        title: 'Updated Title',
        body: 'Updated body content',
        userId: 1
    }
}
);

expect(putResponse.status()).toBe(200);
const responseBody = await putResponse.json();
console.log('PutData: ', responseBody);
expect(responseBody.id).toBe(1);
expect(responseBody.title).toBe('Updated Title');
expect(responseBody.body).toBe('Updated body content');
expect(responseBody.userId).toBe(1);

});