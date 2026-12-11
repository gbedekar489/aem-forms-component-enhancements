# AEM Forms Component Enhancements

A collection of reusable enhancements for Adaptive Forms Core Components in Adobe Experience Manager (AEM) Forms as a Cloud Service.

These enhancements leverage standard HTML, JavaScript, CSS, and the AEM Style System to extend existing Core Components without replacing them or modifying the underlying Adaptive Forms runtime.

## Available enhancements

| Enhancement | Component |
|---|---|
| Address autocomplete | Text Input |
| Interactive location picker | Text Input |
| Graphical drop-down options | Drop-down |
| Checkbox options with icons | Checkbox Group |
| Radio button options with icons | Radio Button Group |
| Selectable checkbox cards | Checkbox Group |
| Selectable radio button cards | Radio Button Group |
| Star rating | Radio Button Group |
| Inline image preview | File Attachment | Rule Editor custom function |

## Prerequisites

- AEM Forms as a Cloud Service.
- An AEM project using Adaptive Forms Core Components.
- Access to Cloud Manager.
- Permissions to configure Adaptive Form templates and component policies.

## Installation

1. Clone or download this repository.
2. Copy the `clientlib-forms-enhancements` folder into your AEM project's clientlibs directory under `ui.apps`.
3. Include the following category in your application's client library configuration:

   ```
   aemforms.enhancements
   ```

4. Deploy your project using Cloud Manager.
5. Open your Adaptive Form in Preview mode to validate the enhancements.

## Configure option icons

Upload the required SVG or PNG icons to AEM Assets.

Configure the Display text property of a Drop-down, Checkbox Group, or Radio Button Group option using the following convention:

```
Display text|DAM asset path
```

For example:

```
Email|/content/dam/icons/email.svg
Mobile|/content/dam/icons/mobile-phone.svg
```

The JavaScript extracts the icon path and displays the image alongside the option label. The configured data value remains unchanged.

Options without icon paths continue to use their standard text presentation.

## Configure card layouts

Use the AEM Style System to configure the following styles in the corresponding component policies.

| Component | Style name | CSS class |
|---|---|---|
| Checkbox Group | Card Layout | `af-checkbox-cards` |
| Radio Button Group | Card Layout | `af-radio-cards` |

Leave Default CSS Classes empty to preserve the standard component appearance.

Apply the Card Layout style to the desired component in the Adaptive Form editor.

Card layouts can be used with or without icons.

## Configure star ratings

Add a Radio Button Group with options representing the desired rating scale. Configure the options in ascending order.

Add the following style to the Radio Button Group policy:

- Style name: Star Rating
- CSS class: `af-star-rating`

Apply the Star Rating style to the component.

The number of stars is determined by the number of configured radio button options.

Configure Card Layout and Star Rating within the same non-combinable style group.

## Configure address autocomplete and location picker

The Location Picker implementation provides address suggestions and displays the selected location on an interactive map.

The default implementation targets a Text Input field named `address` and resolves its runtime value using `$form.address`.

The implementation uses Photon for address search, Leaflet for map rendering, and OpenStreetMap for map tiles.

Review the configuration in `locationpicker.js` to adapt the implementation to your form requirements.

Refer to the corresponding Experience League tutorial for detailed configuration instructions.

## Configure inline image previews

The inline image preview enhancement displays uploaded images directly within an Adaptive Form using the existing File Attachment Core Component.

1. Configure `aemforms.enhancements` as a custom function client library category in the Adaptive Form Container.
1. Add a File Attachment component to the Adaptive Form.
1. Open the Rule Editor for the File Attachment component.
1. Configure a rule to invoke the **Display Image Preview**
   custom function when the attachment value changes.
1. Preview the form and upload an image.

The enhancement supports JPEG, PNG, GIF, and WebP images, including multiple image attachments.

The preview is cleared when the attachment is removed and the rule executes.

### Implementation files

* `js/display-image-preview.js`
* `css/inline-image.css`

No external JavaScript libraries are required.

## Browser compatibility

Graphical drop-down options use the modern HTML customizable select capability, including `appearance: base-select` and `selectedcontent`.

Browsers without customizable select support are intended to receive a text-only fallback.

Checkbox and radio button icons use standard HTML image elements. Card layouts and star ratings use modern CSS selectors, including `:has()`.

Validate browser compatibility against your application's supported browser matrix.

## Implementation considerations

- Publish the required DAM assets and updated template policies.
- Validate keyboard navigation and accessibility.
- Verify form validation, reset, dynamic options, and submission behavior.
- The option icon convention stores icon paths within display labels. Consider integrations that consume `enumNames`.
- Review external mapping service usage policies, privacy requirements, and Content Security Policy configuration before using the Location Picker in production.
- Address search queries are transmitted to the external Photon service.
- Avoid loading duplicate copies of the client library.

## Related Experience League tutorials

- Address autocomplete and location picker — link to existing tutorial.
- Enhance Adaptive Forms choice components with icons, cards, and star ratings — link to tutorial when published.

## About these samples

These implementations demonstrate how customers can extend Adaptive Forms Core Components using existing authoring mechanisms and standard web technologies.

Review and adapt the sample implementations to meet your application's production requirements.