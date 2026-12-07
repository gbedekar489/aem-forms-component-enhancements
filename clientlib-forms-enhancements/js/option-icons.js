(function () {
    "use strict";

    const DROPDOWN_SELECTOR =
        "select.cmp-adaptiveform-dropdown__widget";

    const CHECKBOX_SELECTOR =
        ".cmp-adaptiveform-checkboxgroup__option-label";

    const RADIO_SELECTOR =
        ".cmp-adaptiveform-radiobutton__option-label";

    const ICON_CLASS =
        "cmp-adaptiveform-dropdown__widget--icons";

    const CHECKBOX_ICON_CLASS =
        "cmp-adaptiveform-checkboxgroup__option-label--icons";

    const RADIO_ICON_CLASS =
        "cmp-adaptiveform-radiobutton__option-label--icons";

    const supportsIcons =
        CSS.supports("appearance", "base-select");

    // Shared parser for all choice components
    function parseOption(text) {

        const separator = text.lastIndexOf("|");

        if (separator === -1) {
            return null;
        }

        const label = text.slice(0, separator).trim();
        const path = text.slice(separator + 1).trim();

        if (!path.startsWith("/content/dam/")) {
            return null;
        }

        let url;

        try {
            url = new URL(path, window.location.origin);
        } catch (error) {
            return null;
        }

        if (
            url.origin !== window.location.origin ||
            !url.pathname.startsWith("/content/dam/")
        ) {
            return null;
        }

        return {
            label: label,
            icon: url.href
        };
    }

    // Shared image creation function
    function createIcon(url) {

        const img = document.createElement("img");

        img.src = url;
        img.alt = "";
        img.setAttribute("data-option-icon", "");

        return img;
    }

    // Render dropdown icons
    function renderOptionIcons(select) {

        if (select.multiple) {
            return;
        }

        let hasIcons = false;
        let optionsChanged = false;

        Array.from(select.options).forEach(option => {

            const config = parseOption(option.textContent);

            if (config) {

                // Preserve the underlying option value
                const value = option.value;

                option.textContent = config.label;
                option.value = value;

                if (supportsIcons) {
                    option.prepend(createIcon(config.icon));
                }

                optionsChanged = true;
            }

            if (option.querySelector("img[data-option-icon]")) {
                hasIcons = true;
            }
        });

        if (!supportsIcons || !hasIcons) {

            select.classList.remove(ICON_CLASS);

            select.querySelector(
                ":scope > button[data-icon-button]"
            )?.remove();

            return;
        }

        select.classList.add(ICON_CLASS);

        const existingContent =
            select.querySelector("selectedcontent");

        if (optionsChanged || !existingContent) {

            select.querySelector(
                ":scope > button[data-icon-button]"
            )?.remove();

            if (!select.querySelector(":scope > button")) {

                const button = document.createElement("button");

                button.type = "button";

                button.setAttribute("data-icon-button", "");

                button.appendChild(
                    document.createElement("selectedcontent")
                );

                select.prepend(button);
            }
        }
    }

    // Shared renderer for Checkbox and Radio Button groups
    function renderChoiceIcons(label) {

        const span = label.querySelector("span");

        const input = label.querySelector(
            'input[type="checkbox"], input[type="radio"]'
        );

        if (!span || !input) {
            return;
        }

        const config = parseOption(span.textContent);

        if (!config) {
            return;
        }

        const iconClass = input.type === "radio"
            ? RADIO_ICON_CLASS
            : CHECKBOX_ICON_CLASS;

        // Remove previously rendered icons
        label.querySelectorAll("img[data-option-icon]")
            .forEach(img => img.remove());

        // Display only the label
        span.textContent = config.label;

        // Remove icon path from accessibility label
        const ariaLabel = input.getAttribute("aria-label");

        if (ariaLabel) {

            const ariaConfig = parseOption(ariaLabel);

            if (ariaConfig) {
                input.setAttribute(
                    "aria-label",
                    ariaConfig.label
                );
            }
        }

        // Insert icon before the display text
        label.insertBefore(
            createIcon(config.icon),
            span
        );

        label.classList.add(iconClass);
    }

    // Render all supported choice components
    function renderAllComponents() {

        document.querySelectorAll(DROPDOWN_SELECTOR)
            .forEach(renderOptionIcons);

        document.querySelectorAll(
            CHECKBOX_SELECTOR + ", " + RADIO_SELECTOR
        ).forEach(renderChoiceIcons);
    }

    // Shared initialization and DOM observer
    function initialize() {

        let scheduled = false;

        const observer = new MutationObserver(() => {

            if (scheduled) {
                return;
            }

            scheduled = true;

            requestAnimationFrame(() => {

                scheduled = false;

                renderAllComponents();
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true
        });

        renderAllComponents();
    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialize,
            { once: true }
        );

    } else {

        initialize();
    }

})();