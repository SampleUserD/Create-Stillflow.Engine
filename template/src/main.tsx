import { collections, runtime } from '@stillflow/engine';
import './style.css';

const { $, $it, $index } = runtime;

const items = collections.Flushable.fenwick<{ id: number; text: string }>(16);

items.attach([
  { id: 1, text: 'Element 1' },
  { id: 2, text: 'Element 2' },
  { id: 3, text: 'Element 3' }
])

function add_item() {
  items.add({ id: items.size + 1, text: `Element ${items.size + 1}` })
  update()

  document.getElementById('list-root')?.lastElementChild?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
}

function remove_item(_: MouseEvent, index: number) {
  items.drop(index)
  update()
}

const App = $(
  <div class="layout">
    <header class="header">
      <h1>Stillflow Engine</h1>
      <p>Synchronous delta-based updates — no VDOM diffing</p>
    </header>

    <div class="list-area">
      <ul id="list-root" style="list-style: none;">
        <for select={items}>
          <li class="item">
            <span class="item-index">{$it.id}</span>
            <span class="item-text">{$it.text}</span>
            <button class="item-remove" type={"button" as const} title="Remove" sf: click={[remove_item, $index] as const}>✕</button>
          </li>
        </for>
      </ul>
    </div>

    <footer class="footer">
      <span id="counter">{items.size} items</span>
      <button onclick={add_item}>
        Add Item
      </button>
    </footer>
  </div>
);

const root = document.getElementById('app')!;
const update = App(root);

update()

