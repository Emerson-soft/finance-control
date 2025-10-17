import { compare, hashing } from "./hashing"

describe('hash function', () => {
  it('shloud parse string to hash', async () => {
    const text = 'teste'
    const text2= 'test2'    
    const hash = await hashing(text)
    const hash2 = await hashing(text2)
    expect(hash).toBeDefined()
    expect(hash.length).toEqual(60)

    expect(hash2).toBeDefined()
    expect(hash2.length).toEqual(60)

    expect(hash).not.toEqual(hash2)
  })

  it ('should compare hash', async () => {
    const text = 'teste'
    const hash = await hashing(text)
    
    const isValid = await compare(text, hash)
    expect(isValid).toBeTruthy()
  })  
})