(function () {
    "use strict";

    const SELECTOR = ".cmp-verticaltabs";

    let scheduled = false;

    function parseTitle(text) {

        const separator = text.lastIndexOf("|");

        if (separator === -1) return null;

        const title = text.slice(0, separator).trim();
        const path = text.slice(separator + 1).trim();

        if (!path.startsWith("/content/dam/")) {
            return null;
        }

        let url;

        try {
            url = new URL(path, location.origin);
        } catch (error) {
            return null;
        }

        if (
            url.origin !== location.origin ||
            !url.pathname.startsWith("/content/dam/")
        ) {
            return null;
        }

        return {
            title: title,
            icon: url.href
        };
    }

    // =====================================
    // Render vertical tab icons
    // =====================================

    function renderTabIcons(tabs) {

        tabs.forEach(tab => {

            const text = tab.textContent.trim();
            const config = parseTitle(text);

            if (!config) return;

            tab.textContent = config.title;

            const img = document.createElement("img");

            img.src = config.icon;
            img.alt = "";
            img.setAttribute("data-tab-icon", "");

            tab.prepend(img);

            tab.classList.add("af-tab-with-icon");

            // Clean the corresponding panel heading

            const panel = document.getElementById(
                tab.getAttribute("aria-controls")
            );

            const heading = panel?.querySelector(
                ".cmp-container__label"
            );

            if (heading?.textContent.trim() === text) {
                heading.textContent = config.title;
            }
        });
    }
    function cleanPanelHeading(tab) {

    const panel = document.getElementById(
        tab.getAttribute("aria-controls")
    );

    const heading = panel?.querySelector(
        ".cmp-container__label"
    );

    if (!heading) return;

    const config = parseTitle(heading.textContent);

    if (config) {
        heading.textContent = config.title;
    }
}

    // =====================================
    // Create and update progress bar
    // =====================================

    function renderProgress(group, container, tabs) {

        let progress = group.querySelector(
            ":scope > .af-form-progress"
        );

        if (!progress) {

            progress = document.createElement("div");

            progress.className = "af-form-progress";

            progress.innerHTML = `
                <div class="af-progress-header">
                    <span>Application progress</span>
                    <strong>0%</strong>
                </div>

                <progress
                    value="0"
                    max="100"
                    aria-label="Application navigation progress">
                </progress>

                <div class="af-progress-caption"></div>
            `;

            container.before(progress);
        }

        const visibleTabs = tabs.filter(tab =>
            !tab.hidden &&
            tab.getAttribute("aria-hidden") !== "true" &&
            getComputedStyle(tab).display !== "none"
        );

        const index = visibleTabs.findIndex(tab =>
            tab.getAttribute("aria-selected") === "true"
        );

        const current = index + 1;

        const percentage = visibleTabs.length
            ? Math.round(current / visibleTabs.length * 100)
            : 0;

        const percentageLabel =
            progress.querySelector("strong");

        const progressBar =
            progress.querySelector("progress");

        const caption =
            progress.querySelector(".af-progress-caption");

        const percentageText = percentage + "%";

        const captionText =
            `Section ${current} of ${visibleTabs.length}`;

        // Avoid unnecessary DOM mutations

        if (percentageLabel.textContent !== percentageText) {
            percentageLabel.textContent = percentageText;
        }

        if (progressBar.value !== percentage) {
            progressBar.value = percentage;
        }

        if (caption.textContent !== captionText) {
            caption.textContent = captionText;
        }
    }

    // =====================================
    // Process Vertical Tabs component
    // =====================================

    function renderVerticalTabs(group) {

        const enhancedLayout = !!group.closest(
            ".af-enhanced-tabs"
        );

        const showProgress = !!group.closest(
            ".af-show-progress"
        );

        if (!enhancedLayout && !showProgress) {
            return;
        }

        const container = group.querySelector(
            ":scope > .cmp-verticaltabs__tabs-container"
        );

        if (!container) return;

        const tablist = container.querySelector(
            ":scope > .cmp-verticaltabs__tablist"
        );

        if (!tablist) return;

        const tabs = Array.from(
            tablist.querySelectorAll(
                ":scope > .cmp-verticaltabs__tab"
            )
        );

        if (enhancedLayout) {
            renderTabIcons(tabs);
            tabs.forEach(cleanPanelHeading);
        }

        if (showProgress) {
            renderProgress(group, container, tabs);
        }
    }

    function renderAll() {

        document.querySelectorAll(SELECTOR)
            .forEach(renderVerticalTabs);
    }

    // =====================================
    // Initialize
    // =====================================

    function initialize() {

        const observer = new MutationObserver(() => {

            if (scheduled) return;

            scheduled = true;

            requestAnimationFrame(() => {

                scheduled = false;

                renderAll();
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: [
                "aria-selected",
                "aria-hidden",
                "class",
                "hidden",
                "style"
            ]
        });

        renderAll();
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