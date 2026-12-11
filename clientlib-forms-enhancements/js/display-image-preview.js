/**
 * Displays an inline preview of an attached image.
 * @name displayImagePreview Display Image Preview
 * @param {scope} globals
 */
function displayImagePreview(globals) {

    const field = globals.field;

    const input = Array.from(
        document.querySelectorAll(
            "input.cmp-adaptiveform-fileinput__widget"
        )
    ).find(el => el.name === field.$name);

    if (!input) {
        return;
    }

    const container = input.closest(
        ".cmp-adaptiveform-fileinput"
    );

    if (!container) {
        return;
    }

    // Find or create the preview container
    let preview = container.querySelector(
        ".cmp-adaptiveform-fileinput__preview"
    );

    if (!preview) {
        preview = document.createElement("div");

        preview.className =
            "cmp-adaptiveform-fileinput__preview";

        container.appendChild(preview);
    }

    // Release previously generated image URLs
    preview.querySelectorAll("img").forEach(img => {
        URL.revokeObjectURL(img.src);
    });

    preview.replaceChildren();

    // Get attachment value from the runtime
    const value = field.$value;

    if (!value) {
        return;
    }

    // Support single and multiple attachments
    const attachments = Array.isArray(value)
        ? value
        : [value];

    attachments.forEach(attachment => {

        const file = attachment?.data;

        if (!(file instanceof Blob)) {
            return;
        }

        if (![
            "image/jpeg",
            "image/png",
            "image/gif",
            "image/webp"
        ].includes(file.type)) {
            return;
        }

        const img = document.createElement("img");

        img.src = URL.createObjectURL(file);
        img.alt = "Preview of " + attachment.name;

        preview.appendChild(img);
    });
}