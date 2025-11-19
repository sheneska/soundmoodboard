import { module, test } from 'qunit';
import { setupRenderingTest } from 'soundmoodboard/tests/helpers';
import { render } from '@ember/test-helpers';
import MoodCard from 'soundmoodboard/components/mood-card';

module('Integration | Component | mood-card', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Updating values is achieved using autotracking, just like in app code. For example:
    // class State { @tracked myProperty = 0; }; const state = new State();
    // and update using state.myProperty = 1; await rerender();
    // Handle any actions with function myAction(val) { ... };

    await render(<template><MoodCard /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(<template>
      <MoodCard>
        template block text
      </MoodCard>
    </template>);

    assert.dom().hasText('template block text');
  });
});
