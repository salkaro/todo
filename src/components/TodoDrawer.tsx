'use client';

import {
    Drawer,
    Input,
    Textarea,
    Button,
    VStack,
    Field,
    HStack,
    IconButton,
} from '@chakra-ui/react';
import { Trash2 } from 'lucide-react';
import { Todo } from '@/types/todo';

interface TodoDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    todo: Todo | null;
    onSave: (todo: Todo) => void;
    onDelete: (id: string) => void;
}

export function TodoDrawer({
    isOpen,
    onClose,
    todo,
    onSave,
    onDelete,
}: TodoDrawerProps) {
    if (!todo) return null;

    const handleChange = (
        field: keyof Todo,
        value: string | boolean | null
    ) => {
        const updatedTodo = { ...todo, [field]: value };
        onSave(updatedTodo);
    };

    const handleDelete = () => {
        onDelete(todo.id);
        onClose();
    };

    return (
        <Drawer.Root
            placement="end"
            open={isOpen}
            onOpenChange={(e) => !e.open && onClose()}
            size="md"
        >
            <Drawer.Backdrop />
            <Drawer.Positioner>
                <Drawer.Content>
                    <Drawer.Header borderBottomWidth="1px" pb={4}>
                        <Drawer.Title>Edit Todo</Drawer.Title>
                    </Drawer.Header>
                    <Drawer.CloseTrigger />

                    <Drawer.Body py={6}>
                        <VStack gap={6} align="stretch">
                            {/* Title */}
                            <Field.Root>
                                <Field.Label fontSize="sm" fontWeight="semibold">Title</Field.Label>
                                <Input
                                    value={todo.title}
                                    onChange={(e) => handleChange('title', e.target.value)}
                                    placeholder="Enter todo title..."
                                    size="lg"
                                    autoFocus
                                />
                            </Field.Root>

                            {/* Description */}
                            <Field.Root>
                                <Field.Label fontSize="sm" fontWeight="semibold">Description</Field.Label>
                                <Textarea
                                    value={todo.description}
                                    onChange={(e) => handleChange('description', e.target.value)}
                                    placeholder="Add notes or details..."
                                    rows={8}
                                    resize="vertical"
                                />
                            </Field.Root>

                            {/* Due Date */}
                            <Field.Root>
                                <Field.Label fontSize="sm" fontWeight="semibold">Due Date</Field.Label>
                                <Input
                                    type="date"
                                    value={todo.dueDate || ''}
                                    onChange={(e) =>
                                        handleChange('dueDate', e.target.value || null)
                                    }
                                    size="md"
                                />
                            </Field.Root>

                            {/* Actions */}
                            <HStack gap={3} pt={4}>
                                <Button
                                    colorPalette="blue"
                                    onClick={onClose}
                                    flex={1}
                                    size="lg"
                                >
                                    Done
                                </Button>
                                <IconButton
                                    aria-label="Delete todo"
                                    colorPalette="red"
                                    variant="outline"
                                    onClick={handleDelete}
                                    size="lg"
                                >
                                    <Trash2 size={20} />
                                </IconButton>
                            </HStack>
                        </VStack>
                    </Drawer.Body>
                </Drawer.Content>
            </Drawer.Positioner>
        </Drawer.Root>
    );
}
