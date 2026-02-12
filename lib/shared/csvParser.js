export function parseCSV(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const rows = reader.result.split(/\r?\n/).slice(1).filter(Boolean);
        resolve(rows.map(r => r.split(",")[0]));
      };
      reader.onerror = reject;
      reader.readAsText(file);
    });
  }
  