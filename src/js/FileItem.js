export default class FileItem {
  constructor(fileName, dataUrl, onTotalBytes) {
    this.fileName = fileName;
    this.dataUrl = dataUrl;
    this.onTotalBytes = onTotalBytes; // колбэк для подсчёта общего объёма
    this.progress = 0;
    this.downloading = false;
    this.element = this.createRow();
  }

  createRow() {
    const tr = document.createElement('tr');

    // Название
    const nameTd = document.createElement('td');
    nameTd.textContent = this.fileName;
    tr.append(nameTd);

    // Размер
    const sizeTd = document.createElement('td');
    sizeTd.classList.add('file-size');
    const sizeBytes = this.getBase64DataSize();
    sizeTd.textContent = (sizeBytes / (1024 * 1024)).toFixed(2) + ' MB';
    tr.append(sizeTd);

    // Прогресс
    const progressTd = document.createElement('td');
    const progressContainer = document.createElement('div');
    progressContainer.classList.add('progress-container');
    const progressBar = document.createElement('div');
    progressBar.classList.add('progress-bar');
    progressBar.style.width = '0%';
    progressContainer.append(progressBar);
    progressTd.append(progressContainer);
    tr.append(progressTd);

    // Кнопка
    const actionTd = document.createElement('td');
    const btn = document.createElement('button');
    btn.classList.add('download-btn');
    btn.textContent = 'Скачать';
    btn.addEventListener('click', () => this.startDownload());
    actionTd.append(btn);
    tr.append(actionTd);

    this.sizeTd = sizeTd;
    this.progressBar = progressBar;
    this.downloadBtn = btn;

    return tr;
  }

  // Извлекает чистые байты из Data URL и возвращает их размер в байтах
  getBase64DataSize() {
    const base64 = this.dataUrl.split(',')[1];
    if (!base64) return 0;
    // Размер в байтах = (длина base64 * 3/4) минус padding
    const padding = base64.endsWith('=') ? (base64.endsWith('==') ? 2 : 1) : 0;
    return Math.floor((base64.length * 3) / 4) - padding;
  }

  async startDownload() {
    if (this.downloading) return;
    this.downloading = true;
    this.downloadBtn.disabled = true;
    this.downloadBtn.textContent = 'Загрузка...';
    this.progressBar.style.width = '0%';

    // Имитируем небольшую задержку для наглядности прогресса (убрал)
    // await new Promise(resolve => setTimeout(resolve, 500));

    try {
      // Преобразуем Data URL в Blob
      const response = await fetch(this.dataUrl);
      const blob = await response.blob();

      // Учитываем полный объём скачанного (реальный размер файла)
      if (this.onTotalBytes) {
        this.onTotalBytes(blob.size);
      }

      // Заполняем прогресс-бар до 100%
      this.progressBar.style.width = '100%';

      // Скачивание
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = this.fileName;
      document.body.append(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Ошибка:', err);
      alert('Не удалось загрузить файл');
    } finally {
      this.downloading = false;
      this.downloadBtn.disabled = false;
      this.downloadBtn.textContent = 'Скачать';
    }
  }

  getElement() {
    return this.element;
  }
}
