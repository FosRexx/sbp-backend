// https://hyneks.cz/blog/deep-keys-and-deep-values-utils-in-typescript/
// This is a utility for creating an array of length N
// e.g., Arr<3> // [any, any, any]
/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
type Arr<N extends number, T extends any[] = []> = T['length'] extends N
  ? T
  : Arr<N, [...T, any]>

// This is a utility for decrementing a number by one
// e.g., Decrement<5> // 4
/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
type Decrement<N extends number> =
  Arr<N> extends [any, ...infer U] ? U['length'] : never

type Uncertain<T> = T | undefined

type AreAllValuesObjects<T extends object> = T[keyof T] extends object
  ? true
  : false

export type DeepKeys<
  T,
  Counter extends number = 0,
  Guaranteed extends boolean = true,
> = T extends object
  ? Counter extends 0
    ? Guaranteed extends true
      ? keyof T
      : Uncertain<keyof T>
    : DeepKeys<T[keyof T], Decrement<Counter>, AreAllValuesObjects<T>>
  : never

export type DeepValues<
  T,
  Counter extends number = 0,
  Guaranteed extends boolean = true,
> = T extends object
  ? Counter extends 0
    ? Guaranteed extends true
      ? T[keyof T]
      : Uncertain<T[keyof T]>
    : DeepValues<T[keyof T], Decrement<Counter>, AreAllValuesObjects<T>>
  : never
