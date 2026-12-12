type searchDataType = {
  testName: string
  keyword: string
  expectedResults: string[]
  shouldFindResults: boolean
}

export const searchData: searchDataType[] = [
  {
    testName: 'Search for MacBook products',
    keyword: 'MacBook',
    expectedResults: ["MacBook", "MacBook Air", "MacBook Pro"],
    shouldFindResults: true,
  },
  {
    testName: 'Search for iPhone products',
    keyword: 'Samsung',
    expectedResults: ["Samsung Galaxy Tab 10.1", "Samsung SyncMaster 941BW"],
    shouldFindResults: true,
  },
  {
    testName: 'Search for a non-existing product',
    keyword: 'NonExistingProduct',
    expectedResults: [],
    shouldFindResults: false,
  },
]
