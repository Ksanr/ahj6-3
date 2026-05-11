import FileItem from './FileItem.js';
const storagePdf = require('../files/Storage Standard.pdf');
const streamsPdf = require('../files/Streams Standard.pdf');
const xmlhttpPdf = require('../files/XMLHttpRequest Standard.pdf');

export default class DownloadManager {
  constructor(containerId, totalSpanId) {
    this.container = document.getElementById(containerId);
    this.totalSpan = document.getElementById(totalSpanId);
    this.totalBytes = 0;
    this.files = [
      { name: 'Storage Standard.pdf', data: storagePdf },
      { name: 'Streams Standard.pdf', data: streamsPdf },
      { name: 'XMLHttpRequest Standard.pdf', data: xmlhttpPdf },
    ];
    this.fileItems = [];
    this.init();
  }

  init() {
    this.files.forEach(file => {
      const item = new FileItem(
        file.name,
        file.data,
        (bytes) => this.addBytes(bytes)
      );
      this.fileItems.push(item);
      this.container.append(item.getElement());
    });
    this.updateTotalDisplay();
  }

  addBytes(bytes) {
    this.totalBytes += bytes;
    this.updateTotalDisplay();
  }

  updateTotalDisplay() {
    const mb = this.totalBytes / (1024 * 1024);
    this.totalSpan.textContent = mb.toFixed(2);
  }
}
