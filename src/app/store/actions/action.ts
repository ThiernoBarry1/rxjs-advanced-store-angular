export interface Action<TType extends string = string> {
  readonly type: TType;
}

export type ActionCreator<TType extends string, TPayload extends object | void = void> =
  TPayload extends void
    ? (() => Action<TType>) & { readonly type: TType }
    : ((payload: TPayload) => Action<TType> & TPayload) & { readonly type: TType };

export function createAction<TType extends string>(type: TType): ActionCreator<TType>;
export function createAction<TType extends string, TPayload extends object>(type: TType): ActionCreator<TType, TPayload>;
export function createAction<TType extends string>(type: TType) {
  const creator = (payload?: object) => ({ type, ...(payload ?? {}) });
  creator.type = type;
  return creator;
}
