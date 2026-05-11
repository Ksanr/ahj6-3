import DownloadManager from './DownloadManager.js';

export default class App {
  constructor() {
    new DownloadManager('files-list', 'total-mb');
  }
}
