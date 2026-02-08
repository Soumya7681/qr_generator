
// Note: We need access to the QRCodeStyling instance to trigger download efficiently.
// This helper will now primarily serve as a bridge or fallback.
// However, the cleanest way is to pass the download handler from the Preview component or manage the instance ref in a parent.
// Let's adjust: We will lift the QRCodeStyling instance ref to the parent (GeneratePage) or Context, 
// OR we can pass a "triggerDownload" function down from QRPreview to its parent, which then passes it to controls.
// Actually, `QRPreview` can expose a download method via `useImperativeHandle`.

// But for now, let's keep it simple.
// We'll update `QRPreview` to accept a ref or callback.
// Wait, `downloadImage` in `lib/download.ts` was interacting with DOM. 
// `qr-code-styling` has a `.download()` method. 
// We should use that. 
// So `DownloadControls` needs access to the `qrCode` instance.

// Let's refactor `DownloadControls` to accept an `onDownload` prop instead of handling logic internally?
// Yes.

export const downloadImage = () => {
    console.warn("Deprecated: Use QRCodeStyling instance .download() instead");
};
