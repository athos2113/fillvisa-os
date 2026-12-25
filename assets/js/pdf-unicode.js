/**
 * Lets pdf-lib print names in any alphabet. Load right after pdf-lib.
 *
 * pdf-lib's standard fonts only cover Western European letters, so a single
 * "ł", "ş", "ễ", "北" or "م" throws "WinAnsi cannot encode" and no PDF is made.
 * Fields with such text are drawn with the visitor's own system fonts instead.
 * The field keeps its real Unicode value. All other fields are untouched.
 */
(function () {
  "use strict";

  const FONT_STACK = "Helvetica, Arial, 'Noto Sans', sans-serif";
  const SCALE = 4;

  function canEncode(font, text) {
    try {
      text.split(/\r?\n/).forEach(line => font.encodeText(line));
      return true;
    } catch (error) {
      return false;
    }
  }

  function wrap(context, text, maxWidth) {
    const lines = [];
    text.split(/\r?\n/).forEach(paragraph => {
      let line = "";
      paragraph.split(/(\s+)/).forEach(word => {
        if (context.measureText(line + word).width <= maxWidth) { line += word; return; }
        if (line.trim()) lines.push(line);
        line = "";
        for (const char of word.trimStart()) {
          if (line && context.measureText(line + char).width > maxWidth) { lines.push(line); line = ""; }
          line += char;
        }
      });
      lines.push(line);
    });
    return lines;
  }

  /** Draws text on a canvas the size of the box, shrinking it until it fits. */
  function render(text, width, height, startSize, multiline) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.ceil(width * SCALE));
    canvas.height = Math.max(1, Math.ceil(height * SCALE));
    const context = canvas.getContext("2d");
    context.scale(SCALE, SCALE);

    let size = startSize;
    let lines;
    for (; ; size -= 0.5) {
      context.font = `${size}px ${FONT_STACK}`;
      lines = multiline ? wrap(context, text, width - 4) : [text.replace(/\s+/g, " ")];
      const fits = multiline ? lines.length * size * 1.3 <= height - 2 : context.measureText(lines[0]).width <= width - 4;
      if (fits || size <= 5) break;
    }

    const rtl = /^[^\p{L}]*[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(text);
    context.direction = rtl ? "rtl" : "ltr";
    context.textAlign = rtl ? "right" : "left";
    context.textBaseline = multiline ? "top" : "middle";
    lines.forEach((line, index) => context.fillText(line, rtl ? width - 2 : 2, multiline ? 2 + index * size * 1.3 : height / 2));
    return context.getImageData(0, 0, canvas.width, canvas.height);
  }

  /** Black image with the text as its transparency, so form lines show through. */
  function embed(pdfDoc, image) {
    const alpha = new Uint8Array(image.width * image.height);
    for (let i = 0; i < alpha.length; i += 1) alpha[i] = image.data[i * 4 + 3];
    const dict = { Type: "XObject", Subtype: "Image", Width: image.width, Height: image.height, ColorSpace: "DeviceGray", BitsPerComponent: 8 };
    const mask = pdfDoc.context.register(pdfDoc.context.flateStream(alpha, dict));
    return pdfDoc.context.register(pdfDoc.context.flateStream(new Uint8Array(alpha.length), { ...dict, SMask: mask }));
  }

  const { PDFTextField, pushGraphicsState, popGraphicsState, concatTransformationMatrix, drawObject } = PDFLib;
  const updateAppearances = PDFTextField.prototype.updateAppearances;

  PDFTextField.prototype.updateAppearances = function (font, provider) {
    const text = this.getText() || "";
    if (canEncode(font, text)) return updateAppearances.call(this, font, provider);

    const context = this.doc.context;
    this.acroField.getWidgets().forEach(widget => {
      const { width, height } = widget.getRectangle();
      const declared = Number(((this.acroField.getDefaultAppearance() || "").match(/([\d.]+)\s+Tf/) || [])[1]);
      const image = embed(this.doc, render(text, width, height, declared || Math.min(12, height * 0.7), this.isMultiline()));
      const stream = context.formXObject(
        [pushGraphicsState(), concatTransformationMatrix(width, 0, 0, height, 0, 0), drawObject("Text"), popGraphicsState()],
        { BBox: context.obj([0, 0, width, height]), Resources: { XObject: { Text: image } } }
      );
      widget.setNormalAppearance(context.register(stream));
    });
    this.doc.getForm().markFieldAsClean(this.ref);
  };

  /** page.drawText for a single line in any alphabet. */
  function drawLine(pdfDoc, page, text, { x, y, size, font, width }) {
    if (canEncode(font, text)) { page.drawText(text, { x, y, size, font }); return; }
    const height = size * 1.5;
    const name = page.node.newXObject("Text", embed(pdfDoc, render(text, width, height, size, false)));
    page.pushOperators(pushGraphicsState(), concatTransformationMatrix(width, 0, 0, height, x - 2, y - size * 0.42), drawObject(name), popGraphicsState());
  }

  /** Splits text into lines that fit, in any alphabet. */
  function wrapText(text, size, width) {
    const context = document.createElement("canvas").getContext("2d");
    context.font = `${size}px ${FONT_STACK}`;
    return wrap(context, text, width);
  }

  window.FillvisaPdfText = { drawLine, wrapText };
})();
