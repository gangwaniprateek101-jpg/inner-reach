import type { Book, Author, Segment } from '../backend';

/**
 * Converts a book title to a slug-formatted filename.
 * e.g. "The Inner Reach" → "the-inner-reach.pdf"
 */
function toSlugFilename(title: string): string {
  return (
    title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-') + '.pdf'
  );
}

/**
 * Generates and downloads a PDF for a given book using the browser's
 * print-to-PDF capability. Opens a styled print window with the book
 * content and triggers the print dialog automatically.
 */
export function downloadBookPDF(
  book: Book,
  authors: Author[],
  segments: Segment[],
): void {
  // Get segments for this book, sorted by order
  const bookSegments = segments
    .filter((s) => s.bookId === book.bookId)
    .sort((a, b) => Number(a.order) - Number(b.order));

  if (bookSegments.length === 0) {
    alert('No content available for this book yet.');
    return;
  }

  // Resolve author names
  const bookAuthorIds = book.authorIds.map((id) => id.toString());
  const bookAuthors = authors.filter((a) =>
    bookAuthorIds.includes(a.authorId.toString()),
  );
  const authorNames =
    bookAuthors.length > 0
      ? bookAuthors.map((a) => a.name).join(', ')
      : 'Unknown Author';

  const filename = toSlugFilename(book.title);

  // Build segments HTML
  const segmentsHtml = bookSegments
    .map(
      (seg, index) => `
      <div class="segment">
        <div class="segment-header">
          <span class="page-label">Page ${seg.pageNumber.toString()}</span>
          ${index < bookSegments.length - 1 ? '' : ''}
        </div>
        <div class="segment-text">${escapeHtml(seg.text)}</div>
        ${index < bookSegments.length - 1 ? '<div class="divider">✦</div>' : ''}
      </div>
    `,
    )
    .join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(book.title)}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap');

    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'EB Garamond', Georgia, serif;
      background: #fff;
      color: #1a1a1a;
      line-height: 1.8;
    }

    /* Title page */
    .title-page {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 60px 80px;
      text-align: center;
      page-break-after: always;
      border-bottom: 1px solid #c9a84c;
    }

    .ornament {
      font-size: 18px;
      color: #c9a84c;
      letter-spacing: 0.5em;
      margin-bottom: 40px;
    }

    .book-title {
      font-family: 'Cinzel', 'Times New Roman', serif;
      font-size: 36px;
      font-weight: 600;
      color: #1a1a1a;
      line-height: 1.3;
      margin-bottom: 24px;
      letter-spacing: 0.05em;
    }

    .gold-rule {
      width: 120px;
      height: 1px;
      background: #c9a84c;
      margin: 24px auto;
    }

    .author-name {
      font-family: 'Cinzel', 'Times New Roman', serif;
      font-size: 14px;
      letter-spacing: 0.25em;
      color: #666;
      text-transform: uppercase;
    }

    .book-description {
      font-family: 'EB Garamond', Georgia, serif;
      font-size: 16px;
      font-style: italic;
      color: #555;
      max-width: 480px;
      margin: 32px auto 0;
      line-height: 1.9;
    }

    .segment-count {
      font-family: 'Cinzel', serif;
      font-size: 11px;
      letter-spacing: 0.3em;
      color: #c9a84c;
      text-transform: uppercase;
      margin-top: 48px;
    }

    /* Content pages */
    .content {
      padding: 60px 80px;
      max-width: 720px;
      margin: 0 auto;
    }

    .segment {
      margin-bottom: 48px;
    }

    .segment-header {
      margin-bottom: 20px;
      padding-bottom: 12px;
      border-bottom: 1px solid #e8d5a3;
    }

    .page-label {
      font-family: 'Cinzel', serif;
      font-size: 10px;
      letter-spacing: 0.3em;
      color: #c9a84c;
      text-transform: uppercase;
    }

    .segment-text {
      font-size: 16px;
      line-height: 1.9;
      color: #2a2a2a;
      white-space: pre-wrap;
      text-align: justify;
    }

    .divider {
      text-align: center;
      color: #c9a84c;
      font-size: 14px;
      letter-spacing: 0.5em;
      margin: 40px 0;
    }

    /* Print styles */
    @media print {
      @page {
        margin: 1.5cm 2cm;
        size: A4;
      }

      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }

      .title-page {
        min-height: auto;
        padding: 80px 40px;
      }

      .content {
        padding: 0;
      }

      .segment {
        page-break-inside: avoid;
      }
    }
  </style>
</head>
<body>
  <!-- Title Page -->
  <div class="title-page">
    <div class="ornament">✦ ✦ ✦</div>
    <h1 class="book-title">${escapeHtml(book.title)}</h1>
    <div class="gold-rule"></div>
    <p class="author-name">${escapeHtml(authorNames)}</p>
    ${book.description ? `<p class="book-description">${escapeHtml(book.description)}</p>` : ''}
    <p class="segment-count">✦ ${bookSegments.length} ${bookSegments.length === 1 ? 'Segment' : 'Segments'} ✦</p>
  </div>

  <!-- Content -->
  <div class="content">
    ${segmentsHtml}
  </div>

  <script>
    // Set the document title for the print dialog filename suggestion
    document.title = ${JSON.stringify(filename.replace('.pdf', ''))};
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 800);
    };
  </script>
</body>
</html>`;

  const printWindow = window.open('', '_blank', 'width=900,height=700');
  if (!printWindow) {
    alert('Please allow pop-ups to download the PDF.');
    return;
  }

  printWindow.document.write(html);
  printWindow.document.close();
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
