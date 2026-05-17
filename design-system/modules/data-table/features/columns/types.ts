export interface TableColumn {
  id: string;
  key: string;
  label: string;
  visible: boolean;
  width?: number;
  pinned?: 'left' | 'right' | false;
  sortable?: boolean;
  filterable?: boolean;
}

export interface ColumnLayout {
  columnVisibility?: Record<string, boolean>;
  columnOrder?: string[];
  columnWidths?: Record<string, number>;
}
