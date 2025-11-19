import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';

export default class SessionScreenComponent extends Component {
  @tracked audioOn = true;

  get backgroundStyle() {
    let color = this.args.mood?.color ?? '#ffffff';
    return `--mood-color: ${color};`;
  }

  get videoSrc() {
    return `/videos/${this.args.mood?.id}.mp4`;
  }

  @action
  toggleAudio() {
    let video = document.querySelector('.session-video');
    if (video) {
      video.muted = !video.muted;
      this.audioOn = !video.muted;
    }
  }

  @action
  handleExit() {
    let video = document.querySelector('.session-video');
    if (video) {
      video.pause();
    }
    if (typeof this.args.onExit === 'function') {
      this.args.onExit();
    }
  }
}
