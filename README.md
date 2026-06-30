# RxJS Advanced Store Angular

Projet Angular standalone avec un mini store RxJS inspiré de NgRx.

## Contenu

- `Store` central avec `BehaviorSubject`, `actions$`, `dispatch()` et `select()`
- `TodoActions` avec `createAction()` typé
- `todoReducer()` pur et immutable
- `selectors` séparés, dont un `vm$` pour le template
- `TodoEffects` pour gérer les appels async
- `TodoFacade` pour isoler le composant du store
- `TodoApiService` simulé avec `delay()`

## Installation

```bash
npm install
npm start
```

Puis ouvrir :

```text
http://localhost:4200
```

## Tester l'erreur API simulée

Ajoute une tâche contenant le mot `error`, par exemple :

```text
error test
```

L'effect déclenchera `addTodoFailure`.

## Flux de données

```text
Component
  -> Facade
  -> Store.dispatch(action)
  -> Reducer
  -> State update
  -> Selectors
  -> Template via async pipe

Effect
  -> écoute actions$
  -> appelle TodoApiService
  -> dispatch success/failure
```
