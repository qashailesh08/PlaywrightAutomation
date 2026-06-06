import { test } from '@playwright/test';

test.beforeEach('beforeach', async () => {
    console.log('Before Each......')
});

test.afterEach('Aftereach', async () => {
    console.log('After Each......')
});


test.beforeAll('beforeAll', async () => {
    console.log('Before All')
});

test.afterAll('AfterAll', async () => {
    console.log('After All')
});

test('test1', async () => {
    console.log('test1....');
})
test('test2', async () => {
    console.log('test2....');
})

test('test3', async () => {
    console.log('test3....');
})
test('test4', async () => {
    console.log('test4....');
})

