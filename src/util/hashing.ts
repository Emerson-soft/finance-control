import * as bcrypt from 'bcrypt';

export const hashing = async (value: string): Promise<string> => {
  const saltOrRounds = await bcrypt.genSalt();
  const hash = await bcrypt.hash(value, saltOrRounds);

  return hash
}

export const compare = async (value: string, hash: string): Promise<boolean> => {
  return await bcrypt.compare(value, hash)
}