'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
    Box,
    HStack,
    Text,
    Checkbox,
    IconButton,
} from '@chakra-ui/react';
import { GripVertical, Calendar } from 'lucide-react';
import { Todo } from '@/types/todo';

interface TodoItemProps {
    todo: Todo;
    onToggle: (id: string) => void;
    onClick: () => void;
}

export function TodoItem({ todo, onToggle, onClick }: TodoItemProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: todo.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    // Format due date
    const formatDueDate = (dateStr: string | null) => {
        if (!dateStr) return null;
        const date = new Date(dateStr);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        // Reset time parts for comparison
        today.setHours(0, 0, 0, 0);
        tomorrow.setHours(0, 0, 0, 0);
        date.setHours(0, 0, 0, 0);

        if (date.getTime() === today.getTime()) return 'Today';
        if (date.getTime() === tomorrow.getTime()) return 'Tomorrow';

        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
        });
    };

    const dueDate = formatDueDate(todo.dueDate);
    const isOverdue =
        todo.dueDate &&
        !todo.completed &&
        new Date(todo.dueDate) < new Date(new Date().setHours(0, 0, 0, 0));

    return (
        <Box
            ref={setNodeRef}
            style={style}
            borderWidth="1px"
            borderRadius="md"
            borderColor={{ base: 'gray.200', _dark: 'gray.700' }}
            bg={{ base: 'white', _dark: 'gray.800' }}
            cursor="pointer"
            _hover={{
                bg: { base: 'gray.50', _dark: 'gray.700' }
            }}
            transition="all 0.2s"
            py={3}
            px={4}
            role="group"
        >
            <HStack gap={3}>
                {/* Drag Handle */}
                <IconButton
                    aria-label="Drag to reorder"
                    variant="ghost"
                    size="sm"
                    color="gray.400"
                    cursor="grab"
                    _active={{ cursor: 'grabbing' }}
                    {...attributes}
                    {...listeners}
                >
                    <GripVertical size={18} />
                </IconButton>

                {/* Checkbox */}
                <Checkbox.Root
                    checked={todo.completed}
                    onCheckedChange={() => {
                        onToggle(todo.id);
                    }}
                    colorPalette="green"
                    size="lg"
                    css={{
                        '& [data-scope="checkbox"][data-part="control"]': {
                            _groupHover: {
                                bg: { base: 'gray.50', _dark: 'gray.700' }
                            }
                        }
                    }}
                >
                    <Checkbox.HiddenInput />
                    <Checkbox.Control />
                </Checkbox.Root>

                {/* Content */}
                <Box flex={1} onClick={onClick} minW={0}>
                    <HStack gap={2} align="center">
                        <Text
                            fontSize="md"
                            fontWeight="medium"
                            textDecoration={todo.completed ? 'line-through' : 'none'}
                            color={todo.completed ? 'gray.500' : { base: 'gray.800', _dark: 'gray.100' }}
                            opacity={todo.completed ? 0.6 : 1}
                            truncate
                            flex={1}
                        >
                            {todo.title || 'Untitled'}
                        </Text>

                        {/* Due Date Badge */}
                        {dueDate && (
                            <HStack
                                gap={1}
                                px={2}
                                py={1}
                                bg={isOverdue ? 'red.50' : 'blue.50'}
                                borderRadius="md"
                                fontSize="xs"
                                color={isOverdue ? 'red.600' : 'blue.600'}
                                fontWeight="medium"
                            >
                                <Calendar size={12} />
                                <Text>{dueDate}</Text>
                            </HStack>
                        )}
                    </HStack>
                </Box>
            </HStack>
        </Box>
    );
}
