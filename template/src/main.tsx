import { collections, runtime } from 'stillflow.engine'; // если путь такой, поправь

const { $, $it } = runtime

// 1. Модель данных — одна на всё приложение.
// FlushableCollection хранит дельту: addes, removes, updates, swaps, replaces, clears.
const items = collections.Flushable.array<{ id: number; text: string }>([
  { id: 1, text: 'Элемент 1' },
  { id: 2, text: 'Элемент 2' },
  { id: 3, text: 'Элемент 3' },
]);

// 2. План через $ — видит всё дерево целиком.
// Компилятор превращает этот JSX в ISA-инструкции.
const App = $(
  <div>
    <h1>Stillflow: синхронные дельты</h1>
    <ul id="list-root">
      <for select={items}>
        <li>
          <div class="list-root__id">{$it.id}</div>
          <div class="list-root__text">{$it.text}</div>
        </li>
      </for>
    </ul>
    <button class="list-root__add" onclick={() => items.add({ id: items.size + 1, text: `Элемент ${items.size + 1}` })}>
      Добавить элемент
    </button>
  </div>
);

// 4. Монтирование — без контекста, просто узел.
const root = document.getElementById('app')!;
const update = App(root);

update()

