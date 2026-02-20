export function sanitizeForInifiniteScroll({ data, key, label, description }) {
  try {
    if (!Array.isArray(data)) throw new Error("Data must me Array");

    const optionsArray = data.map((optionItem) => {
      return {
        key: optionItem[`${key}`],
        label: optionItem[`${label}`],
        description: optionItem[`${description}`],
      };
    });

    return optionsArray;
  } catch (err) {
    return [err];
  }
}
