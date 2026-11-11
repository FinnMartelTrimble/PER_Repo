---
title: "Map Styles"
source_url: "https://developer.trimblemaps.com/maps-sdk/guide/maps-toolbox/map-styles/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:37:50.514Z"
---
# Map Styles

Using the Custom Styles Library, you can start with one of our carefully crafted styles and customize it for your use case or business.

***Please note that Custom Styles can only be used with Maps SDK 3.5 and Later***

## Creating a new Map Style

Start by selecting the **Create First Map Style** button on the Map Styles Library landing page.

![Create First Map Style Button](https://developer.trimblemaps.com/maps-sdk/img/guide_firststylebutton.png)

Choose one of our included styles and select the **Edit a Copy** button. This style will be the starting point for your new style.

![Map Toolbox Style Select screenshot](https://developer.trimblemaps.com/maps-sdk/img/guide-toolbox-style-select.webp)

Once you have selected the stylistic starting point, you can preview the out-of-the-box style. Enter a name for your new style and select **Make a Copy** to continue.

![Preview Map Style screenshot](https://developer.trimblemaps.com/maps-sdk/img/guide_stylepreview1.png)

## Using your custom style in a map

Once you have named your style, it is ready to use in a map. Select **Publish**, and you will be presented with some sample code to get you started. You likely want to make adjustments, and you have two options:

1.  Select **Customize** to use our Customizer. This powerful tool allows you to quickly make some of the most common adjustments.
2.  For maximum control, select **Advanced Edit.** The advanced editor takes a little more time to learn to use but may be necessary for some custom styles.

![Advanced Editing options screenshot](https://developer.trimblemaps.com/maps-sdk/img/guide_stylepreview2.png)

## Customizing a Style

The Customizer allows you to adjust the style by applying changes to entire groups of map layers. You can change visibility and color for all **Admin Labels**, for example, without having to edit each of the Admin Label layers. You can also change fonts and icons. All of this requires very little working knowledge of map styling or map technology. ***This is the fastest way to get to a professional and attractive custom style.***

### Layers

To show or hide a group of layers, select the visibility (eye) icon next to the layer group name.

![Show and Hide Layer Buttons](https://developer.trimblemaps.com/maps-sdk/img/guide_showhidelayer.png)

You can also adjust the base color for a layer group using the color picker.

![Colorize Labels](https://developer.trimblemaps.com/maps-sdk/img/guide_colorize.png)

For more precise adjustments, you can use the Hue, Saturation, and Lightness controls. The tool provides buttons for either small or large increases or decreases to each of these values.

![Color Adjust Buttons](https://developer.trimblemaps.com/maps-sdk/img/guide_stylecoloradjust.png)

Please be aware these controls apply a relative adjustment to all of the colors in the impacted layers. To change the color of a particular attribute in a specific layer, use the .

### Adding Layers

In addition to customizing the color and visibility of an existing layer, the Customizer allows you to add a new Layer to display a custom Tileset from your Tileset Library. select **Add Custom Layer**, and select the Tileset source.

![Add Custom Layer](https://developer.trimblemaps.com/maps-sdk/img/guide_styleaddlayer.png)

Select the layer type most appropriate for the source. Specify a position in the layer stack by indicating that your new layer will be below labels, roads, or everything. Specify the line attributes and select **Add Layer**.

### Fonts

Select the **Fonts** tab to change the font and font size for **All Layers** or for specific layers. As you change the font, it changes on the map display so you can see how it will appear on your maps.

![Fonts](https://developer.trimblemaps.com/maps-sdk/img/guide_fonts.png)

### Icon Set

Select the **Icon Set** tab to change the coloring of icons such as road labels and POI pins. As you change the icon set, it changes on the map display so you can see how it will appear on your maps.

![Icon Set](https://developer.trimblemaps.com/maps-sdk/img/guide_iconset.png)

## Advanced Editor

Selecting **Advanced Edit** from the Style Preview page will take you to the Advanced Editor. While the Customizer is meant to make common style adjustments easy, the Advanced Editor allows full control of your style.

![Adv Style Edit](https://developer.trimblemaps.com/maps-sdk/img/guide_styleadvedit.png)

At the top of the Advanced Editor you have some general controls: Close, Save, Undo and Redo.

![Adv Style Edit Buttons](https://developer.trimblemaps.com/maps-sdk/img/guide_styleadveditcontrols.png)

Below the general controls you will see a list of all the layers with a duplicate button and a visibility toggle.

![Adv Style Edit Layers](https://developer.trimblemaps.com/maps-sdk/img/guide_styleadveditlayers.png)

Clicking on any layer will open the **Properties** panel. This panel allows you to see and edit the properties of the layer. For more details on what each property means/does check out the Style Specification [Features Guide.](../../../../style-specification/pages/layers/index.md)

![Adv Style Edit Layer](https://developer.trimblemaps.com/maps-sdk/img/guide_styleadveditlayer.png)

In addition to allowing you to edit any of the layers currently in the style, the **Advanced Edit** feature also allows you to add new layers. The layer ID for the new layer can only contain letters, numbers, hyphens, and underscores and must be unique.

![Adv Style New Layer](https://developer.trimblemaps.com/maps-sdk/img/guide_styleadvnewlayer.png)

Each layer must specify a source. You can select a source from the base sources or you can source the data for your layer from one of your [Tilesets](../custom-tilesets/index.md).

![Adv Style New Layer Source](https://developer.trimblemaps.com/maps-sdk/img/guide_styleadvnewlayersource.png)
