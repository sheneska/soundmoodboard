import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';

export default class ApplicationController extends Controller {
  moods = [
    { id: 'calm', label: 'Calm', color: '#BFDBFE' },    
    { id: 'focus', label: 'Focus', color: '#FEF9C3' },   
    { id: 'destress', label: 'Destress', color: '#FECACA' }, 
    { id: 'anxious', label: 'Anxious', color: '#E9D5FF' } 
];

  @tracked currentMood = null; // null = idle, object = in session

  @action
  startSession(moodId) {
    this.currentMood = this.moods.find((m) => m.id === moodId) ?? null;
  }

  @action
  exitSession() {
    this.currentMood = null;
  }
}

