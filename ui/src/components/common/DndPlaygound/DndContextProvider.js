import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove, // Import arrayMove for reordering
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useState, useEffect, useMemo } from "react"; // Import useState and useEffect
import { useDispatch } from "react-redux"; // Import useDispatch
import TemplateTile from "../../testcode-feature/TemplateTile/TemplateTile";
import { SortableItem } from "./SortableItem";
import { reorderTemplates } from "../../../store/actions/testcodeActions"; // Import the action creator

const DndContextProvider = ({
  templateData,
  handleTemplateClick,
  addTcFlags,
  handleChangeCheckbox,
}) => {
  const dispatch = useDispatch(); // Get the dispatch function
  const sensors = useSensors(
    // Add activation constraint to PointerSensor
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // State to manage the order of items
  const [orderedItems, setOrderedItems] = useState([]);

  // Initialize or update orderedItems when templateData changes
  useEffect(() => {
    setOrderedItems(templateData || []);
  }, [templateData]);

  // Create an array of IDs based on the current order for SortableContext
  const itemIds = useMemo(
    () => orderedItems.map((item) => item.id),
    [orderedItems]
  );

  function handleDragEnd(event) {
    const { active, over } = event;

    if (active && over && active.id !== over.id) {
      setOrderedItems((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        if (oldIndex === -1 || newIndex === -1) {
          return items;
        }

        const newItems = arrayMove(items, oldIndex, newIndex);
        dispatch(reorderTemplates(newItems)); // Dispatch the action with the new order
        return newItems; // Return the new order to update local state as well
      });
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd} // Now implemented
    >
      {/* Use the array of IDs from the ordered state */}
      <SortableContext items={itemIds} strategy={verticalListSortingStrategy}>
        {/* Map over the orderedItems state to render SortableItem + TemplateTile */}
        {orderedItems.map((template) => (
          <SortableItem key={template.id} id={template.id}>
            <TemplateTile
              // Key is on SortableItem
              id={template.id} // Pass id for checkbox handling
              // index={index + 1}
              title={template.template_name}
              lang={"python"}
              score={template.score}
              setOpenCallback={() => handleTemplateClick(template.id)}
              addTcFlag={addTcFlags[template.id] || false}
              handleAddTcToggle={handleChangeCheckbox}
              source={template.source} // Pass the source to TemplateTile
            />
          </SortableItem>
        ))}
      </SortableContext>
    </DndContext>
  );
};

export default DndContextProvider;
