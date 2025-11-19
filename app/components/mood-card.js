import Component from '@glimmer/component';

export default class MoodCardComponent extends Component {
  get styleString() {
  let color = this.args.mood?.color ?? '#ffffff';
  return `
    background: radial-gradient(
      circle at top,
      ${color},
      rgba(255, 255, 255, 0.7)
    );
  `;
}

}
