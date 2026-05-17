import type { ReactNode } from 'react';
import * as Core from './core';
import * as DateTime from './date-time';
import * as Disclosure from './disclosure';
import * as Feedback from './feedback-status';
import * as Form from './form/index';
import * as Layout from './layout/index';
import * as Media from './media/index';
import type { ComponentMenuItem } from './meta';
import * as Navigation from './navigation/index';
import * as Overlays from './overlays/index';
import * as Sliders from './sliders-pickers/index';

export const demoMap: Record<ComponentMenuItem, () => ReactNode> = {
  button: Core.ButtonDemo,
  alert: Core.AlertDemo,
  badge: Core.BadgeDemo,
  card: Core.CardDemo,
  datePicker: DateTime.DatePickerDemo,
  timePicker: DateTime.TimePickerDemo,
  accordion: Disclosure.AccordionDemo,
  toaster: Feedback.ToasterDemo,
  container: Layout.ContainerDemo,
  divider: Layout.DividerDemo,
  flex: Layout.FlexDemo,
  grid: Layout.GridDemo,
  stack: Layout.StackDemo,
  scrollArea: Layout.ScrollAreaDemo,
  spacer: Layout.SpacerDemo,
  audioPlayer: Media.AudioDemo,
  videoPlayer: Media.VideoDemo,
  imageGallery: Media.ImageGalleryDemo,
  carousel: Media.CarouselDemo,
  breadcrumb: Navigation.BreadcrumbDemo,
  sidebarTree: Navigation.SidebarTreeDemo,
  stepper: Navigation.StepperDemo,
  tabs: Navigation.TabsDemo,
  switch: Form.SwitchDemo,
  checkbox: Form.CheckboxDemo,
  multiSelectChips: Form.MultiSelectChipsDemo,
  multiSelect: Form.MultiSelectDemo,
  searchInput: Form.SearchInputDemo,
  form: Form.FormDemo,
  nestedDropdown: Form.NestedDropdownDemo,
  tooltip: Overlays.TooltipDemo,
  popover: Overlays.PopoverDemo,
  dialog: Overlays.DialogDemo,
  colorPicker: Sliders.ColorPickerDemo,
  rating: Sliders.RatingDemo,
};
