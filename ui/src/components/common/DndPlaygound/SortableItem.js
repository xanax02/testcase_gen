import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

export function SortableItem(props) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: props.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  // Define combinedStyle by merging the dnd-kit style with flexbox styles
  const combinedStyle = {
    ...style, // Spread the styles from useSortable (transform, transition)
    display: 'flex',
    alignItems: 'center', // Vertically align the handle and content
  };

  return (
    // Apply the combined style here
    <div ref={setNodeRef} style={combinedStyle} {...attributes}>
      {/* Use a drag icon for the handle */}
      <button
        {...listeners}
        style={{
          cursor: "grab",
          border: "none",
          background: "none",
          padding: "0 8px 0 0", // Added right padding
          fontSize: "1.2em", // Slightly larger icon
          alignSelf: 'stretch', // Make button height match container if needed
          display: 'flex',
          alignItems: 'center',
        }}
      >
        ⠿
      </button>
      {/* Let the children (TemplateTile) take up remaining space */}
      <div style={{ flexGrow: 1 }}>
        {props.children}
      </div>
    </div>
  );
}
