import { Check, ChevronDown, ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  Button,
  Checkbox,
  DialogTrigger,
  Popover,
  type Selection,
  Tree,
  TreeItem,
  TreeItemContent,
} from 'react-aria-components';

interface Node {
  id: string;
  name: string;
  href?: string;
  children?: Node[];
}

export interface NestedDropdownProps {
  data: Node[];
  selectionMode?: 'single' | 'multiple';
  onSelect?: (selectedIds: string[]) => void;
  selectedIds?: string[];
  showCheckbox?: boolean;
  showInPopover?: boolean;
  triggerLabel?: string;
}

export function NestedDropdown({
  data,
  selectionMode = 'single',
  onSelect,
  showCheckbox = false,
  showInPopover = false,
  triggerLabel = 'Select Items',
  selectedIds,
}: NestedDropdownProps) {
  const [localSelection, setLocalSelection] = useState<string[]>(selectedIds || []);

  useEffect(() => {
    if (selectedIds !== undefined) {
      setLocalSelection(selectedIds);
    }
  }, [selectedIds]);

  const selectedKeys = useMemo(
    () => new Set(localSelection.map((id) => String(id))),
    [localSelection]
  );

  const handleSelectionChange = (keys: Selection) => {
    const nextIds = keys === 'all' ? ['all'] : Array.from(keys as Set<string | number>).map(String);

    setLocalSelection(nextIds);

    onSelect?.(nextIds);
  };

  const renderNodes = (nodes: Node[], level = 0) =>
    nodes.map((node) => (
      <TreeItem
        key={node.id}
        id={node.id}
        textValue={node.name}
        hasChildItems={!!node.children}
        href={node.href}
        target={node.href ? '_blank' : undefined}
        rel={node.href ? 'noopener noreferrer' : undefined}
        className="outline-none group"
      >
        <TreeItemContent>
          {({ isSelected, isExpanded }) => (
            <div
              className={`flex items-center gap-2 mt-1 px-2 py-1.5 rounded-md outline-none transition-all
            ${isSelected ? 'bg-primary text-card' : 'hover:bg-border text-soft'}
            ${node.href ? 'cursor-pointer' : 'cursor-default'}`}
              style={{ marginLeft: level * 12 }}
            >
              {node.children && (
                <Button slot="chevron" className="outline-none">
                  {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </Button>
              )}

              {!node.children && level > 0 && <div className="w-4" />}

              {showCheckbox && (
                <Checkbox
                  slot="selection"
                  className="outline-none"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div
                    className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-card border-card' : 'bg-card border-subtle'
                    }`}
                  >
                    {isSelected && <Check size={14} strokeWidth={4} className="text-primary" />}
                  </div>
                </Checkbox>
              )}

              <span className={`text-sm flex-1 truncate ${isSelected ? 'font-semibold' : ''}`}>
                {node.name}
              </span>
            </div>
          )}
        </TreeItemContent>
        {node.children && renderNodes(node.children, level + 1)}
      </TreeItem>
    ));

  const TreeContent = (
    <Tree
      aria-label="Nested Tree"
      selectionMode={selectionMode}
      selectionBehavior="toggle"
      selectedKeys={selectedKeys}
      onSelectionChange={handleSelectionChange}
      className="flex flex-col overflow-auto p-2 outline-none w-full max-h-[400px]"
    >
      {renderNodes(data)}
    </Tree>
  );

  if (showInPopover) {
    return (
      <DialogTrigger>
        <Button className="flex items-center justify-between gap-2 px-4 py-2 bg-card border border-subtle rounded-md w-full text-sm">
          <span>
            {triggerLabel} {localSelection.length > 0 && `(${localSelection.length})`}
          </span>
          <ChevronDown size={16} />
        </Button>
        <Popover
          className="bg-card border shadow-xl rounded-lg overflow-hidden"
          style={{ width: 'var(--trigger-width)' }}
        >
          {TreeContent}
        </Popover>
      </DialogTrigger>
    );
  }

  return (
    <div className="w-full border border-dim rounded-lg bg-card overflow-hidden">{TreeContent}</div>
  );
}
