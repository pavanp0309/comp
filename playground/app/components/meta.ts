export type ComponentMenuItem =
  | 'button'
  | 'alert'
  | 'badge'
  | 'card'
  | 'datePicker'
  | 'timePicker'
  | 'toaster'
  | 'container'
  | 'divider'
  | 'flex'
  | 'grid'
  | 'stack'
  | 'scrollArea'
  | 'spacer'
  | 'audioPlayer'
  | 'imageGallery'
  | 'videoPlayer'
  | 'carousel'
  | 'breadcrumb'
  | 'sidebarTree'
  | 'stepper'
  | 'switch'
  | 'checkbox'
  | 'searchInput'
  | 'form'
  | 'nestedDropdown'
  | 'multiSelectChips'
  | 'multiSelect'
  | 'tabs'
  | 'accordion'
  | 'tooltip'
  | 'popover'
  | 'dialog'
  | 'grid'
  | 'colorPicker'
  | 'rating';

export type ComponentGroup =
  | 'Core'
  | 'Date Time'
  | 'Disclosure'
  | 'Feedback Status'
  | 'Layout'
  | 'Media'
  | 'Sliders & Pickers'
  | 'Form'
  | 'Navigation'
  | 'Overlays';

export type ComponentMeta = {
  id: ComponentMenuItem;
  label: string;
  group: ComponentGroup;
  summary: string;
};

export const componentMenu: ComponentMeta[] = [
  {
    id: 'alert',
    label: 'Alert',
    group: 'Core',
    summary: 'Contextual feedback messages with support for icons, actions, and dismissals.',
  },
  {
    id: 'button',
    label: 'Button',
    group: 'Core',
    summary: 'Interactive trigger for actions and navigations with multiple semantic intents.',
  },
  {
    id: 'badge',
    label: 'Badge',
    group: 'Core',
    summary: 'Compact elements for displaying status, counts, or small metadata labels.',
  },
  {
    id: 'card',
    label: 'Card',
    group: 'Core',
    summary:
      'Flexible content container with dedicated slots for headers, body content, and footers.',
  },

  {
    id: 'datePicker',
    label: 'Date Picker',
    group: 'Date Time',
    summary:
      'Sophisticated date and range selection with support for constraints, disabled dates, and internationalized formatting.',
  },
  {
    id: 'timePicker',
    label: 'Time Picker',
    group: 'Date Time',
    summary:
      'Precision time input for selecting hours, minutes, and periods (AM/PM) with optional seconds support.',
  },
  {
    id: 'accordion',
    label: 'Accordion',
    group: 'Disclosure',
    summary:
      'Vertically stacked interactive headings used to toggle the visibility of content sections, ideal for FAQs and grouped settings.',
  },
  {
    id: 'toaster',
    label: 'Toaster',
    group: 'Feedback Status',
    summary:
      'Global notification system for brief, non-interruptive messages with progress tracking.',
  },
  {
    id: 'container',
    label: 'Container',
    group: 'Layout',
    summary: 'Centers and constrains content width using responsive breakpoints or fluid behavior.',
  },
  {
    id: 'divider',
    label: 'Divider',
    group: 'Layout',
    summary: 'Visual and accessible separator for grouping content or inline elements.',
  },
  {
    id: 'flex',
    label: 'Flex',
    group: 'Layout',
    summary:
      'Low-level layout utility for controlling alignment, direction, and distribution of child elements.',
  },
  {
    id: 'grid',
    label: 'Grid',
    group: 'Layout',
    summary:
      'A powerful 24-column responsive layout system for creating structured and complex page designs.',
  },
  {
    id: 'stack',
    label: 'Stack',
    group: 'Layout',
    summary:
      'Primitive layout component that manages vertical or horizontal spacing between elements.',
  },
  {
    id: 'scrollArea',
    label: 'Scroll Area',
    group: 'Layout',
    summary:
      'Custom-styled scroll container with support for vertical, horizontal, or bidirectional overflow.',
  },
  {
    id: 'spacer',
    label: 'Spacer',
    group: 'Layout',
    summary:
      'An invisible flex utility used to push elements apart or provide fixed spacing in a layout.',
  },
  {
    id: 'audioPlayer',
    label: 'Audio Player',
    group: 'Media',
    summary:
      'A customizable interface for playing audio files with support for tracks, posters, and volume controls.',
  },
  {
    id: 'carousel',
    label: 'Carousel',
    group: 'Media',
    summary:
      'An interactive slideshow component for cycling through images and descriptive content with auto-play support.',
  },
  {
    id: 'imageGallery',
    label: 'Image Gallery',
    group: 'Media',
    summary:
      'A responsive grid or slider for displaying collections of images with progress tracking and pagination.',
  },
  {
    id: 'videoPlayer',
    label: 'Video Player',
    group: 'Media',
    summary:
      'A unified video interface supporting HTML5, YouTube, and Vimeo providers with captioning and autoplay features.',
  },
  {
    id: 'breadcrumb',
    label: 'Breadcrumb',
    group: 'Navigation',
    summary:
      'Hierarchical path indicators that help users understand their current location within an application.',
  },
  {
    id: 'sidebarTree',
    label: 'Sidebar Tree',
    group: 'Navigation',
    summary:
      'A nested tree-view navigation system designed for complex application sidebars with support for sections and icons.',
  },
  {
    id: 'stepper',
    label: 'Stepper',
    group: 'Navigation',
    summary:
      'A robust multi-step workflow component that manages form state, validation, and complex navigation logic between steps.',
  },
  {
    id: 'tabs',
    label: 'Tabs',
    group: 'Navigation',
    summary:
      'A tabbed interface for organizing related content into panels, supporting horizontal and vertical orientations with icon support.',
  },
  {
    id: 'tooltip',
    label: 'Tooltip',
    group: 'Overlays',
    summary:
      'A brief informational popup that appears when hovering over or focusing on an element.',
  },
  {
    id: 'popover',
    label: 'Popover',
    group: 'Overlays',
    summary:
      'A non-modal floating container for displaying rich content, menus, or interactive elements.',
  },
  {
    id: 'dialog',
    label: 'Dialog',
    group: 'Overlays',
    summary:
      'An accessible modal window used for critical actions, data entry, or focused interactions.',
  },
  {
    id: 'colorPicker',
    label: 'Color Picker',
    group: 'Sliders & Pickers',
    summary:
      'Advanced color selection interface supporting Hex, RGBA, and HSL with integrated eye-dropper and swatch presets.',
  },
  {
    id: 'rating',
    label: 'Rating',
    group: 'Sliders & Pickers',
    summary:
      'Interactive feedback component using stars, custom icons, or numerical scales with support for labels and precision half-steps.',
  },
  {
    id: 'checkbox',
    label: 'Checkbox',
    group: 'Form',
    summary:
      'A standard input for selecting one or multiple options from a list or confirming legal agreements.',
  },
  {
    id: 'multiSelectChips',
    label: 'Multi-Select Chips',
    group: 'Form',
    summary:
      'An interactive input for creating and managing a collection of tags or categories with keyboard support.',
  },
  {
    id: 'multiSelect',
    label: 'Multi-Select',
    group: 'Form',
    summary:
      'A robust dropdown for selecting multiple items from large lists with support for search, "Select All", and async data fetching.',
  },
  {
    id: 'nestedDropdown',
    label: 'Nested Dropdown',
    group: 'Form',
    summary:
      'A hierarchical selection component for displaying complex parent-child relationships in an expandable tree or popover menu.',
  },
  {
    id: 'searchInput',
    label: 'Search Input',
    group: 'Form',
    summary:
      'A specialized text input optimized for search queries, featuring clear buttons and integrated loading states.',
  },
  {
    id: 'switch',
    label: 'Switch',
    group: 'Form',
    summary:
      'A specialized text input optimized for search queries, featuring clear buttons and integrated loading states.',
  },
];
