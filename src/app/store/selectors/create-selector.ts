export function createSelector<TState, TResult>(
  selector: (state: TState) => TResult
): (state: TState) => TResult {
  let initialized = false;
  let lastState: TState;
  let lastResult: TResult;

  return (state: TState) => {
    if (!initialized || state !== lastState) {
      lastState = state;
      lastResult = selector(state);
      initialized = true;
    }

    return lastResult;
  };
}
