'use client';

import { useState, useEffect, useRef } from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
    Container,
    VStack,
    Heading,
    Button,
    Box,
    Text,
    HStack,
} from '@chakra-ui/react';
import { Plus } from 'lucide-react';
import { Todo } from '@/types/todo';
import { loadTodos, saveTodos, generateId } from '@/utils/storage';
import { TodoItem } from '@/components/TodoItem';
import { TodoDrawer } from '@/components/TodoDrawer';
import { ThemeToggle } from '@/components/ThemeToggle';

export function TodoList() {
    const [todos, setTodos] = useState<Todo[]>(() => loadTodos());
    const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const mountedRef = useRef(false);

    // Configure sensors for drag and drop
    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8, // Prevents accidental drags
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    // Save todos to sessionStorage whenever they change
    useEffect(() => {
        if (mountedRef.current) {
            saveTodos(todos);
        } else {
            mountedRef.current = true;
        }
    }, [todos]);

    /**
     * Create a new todo
     */
    const handleAddTodo = () => {
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0]; // Format: YYYY-MM-DD

        const newTodo: Todo = {
            id: generateId(),
            title: '',
            description: '',
            dueDate: todayStr,
            completed: false,
            order: todos.length,
            createdAt: new Date().toISOString(),
        };

        setTodos([...todos, newTodo]);
        setSelectedTodo(newTodo);
        setIsDrawerOpen(true);
    };

    /**
     * Handle drag end - reorder todos
     */
    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (!over || active.id === over.id) return;

        setTodos((items) => {
            const oldIndex = items.findIndex((item) => item.id === active.id);
            const newIndex = items.findIndex((item) => item.id === over.id);

            const reordered = arrayMove(items, oldIndex, newIndex);

            // Update order property
            return reordered.map((item, index) => ({
                ...item,
                order: index,
            }));
        });
    };

    /**
     * Toggle todo completion status
     */
    const handleToggleTodo = (id: string) => {
        setTodos((items) =>
            items.map((item) =>
                item.id === id ? { ...item, completed: !item.completed } : item
            )
        );
    };

    /**
     * Open drawer to edit todo
     */
    const handleEditTodo = (todo: Todo) => {
        setSelectedTodo(todo);
        setIsDrawerOpen(true);
    };

    /**
     * Save changes to a todo
     */
    const handleSaveTodo = (updatedTodo: Todo) => {
        setTodos((items) =>
            items.map((item) => (item.id === updatedTodo.id ? updatedTodo : item))
        );
        setSelectedTodo(updatedTodo);
    };

    /**
     * Delete a todo
     */
    const handleDeleteTodo = (id: string) => {
        setTodos((items) => items.filter((item) => item.id !== id));
        setSelectedTodo(null);
    };

    /**
     * Close drawer
     */
    const handleCloseDrawer = () => {
        setSelectedTodo(null);
        setIsDrawerOpen(false);
    };

    return (
        <Box minH="100vh" bg={{ base: 'gray.50', _dark: 'gray.900' }} py={8}>
            <Container maxW="container.sm">
                <VStack gap={6} align="stretch">
                    {/* Header with Theme Toggle */}
                    <HStack justify="space-between" align="start">
                        <Box flex={1}>
                            <Heading size="2xl" mb={2}>
                                My Todos
                            </Heading>
                            <Text color={{ base: 'gray.600', _dark: 'gray.400' }} fontSize="md">
                                {todos.length === 0
                                    ? 'No todos yet. Create one to get started!'
                                    : `${todos.filter((t) => !t.completed).length} of ${todos.length} remaining`}
                            </Text>
                        </Box>
                        <ThemeToggle />
                    </HStack>

                    {/* Add Todo Button */}
                    <Button
                        colorPalette="blue"
                        size="sm"
                        onClick={handleAddTodo}
                        fontWeight="medium"
                        alignSelf="flex-start"
                    >
                        <Plus size={16} />
                        Add Todo
                    </Button>

                    {/* Todo List with Drag and Drop */}
                    <DndContext
                        sensors={sensors}
                        collisionDetection={closestCenter}
                        onDragEnd={handleDragEnd}
                    >
                        <SortableContext
                            items={todos.map((t) => t.id)}
                            strategy={verticalListSortingStrategy}
                        >
                            <VStack gap={2} align="stretch">
                                {todos.map((todo) => (
                                    <TodoItem
                                        key={todo.id}
                                        todo={todo}
                                        onToggle={handleToggleTodo}
                                        onClick={() => handleEditTodo(todo)}
                                    />
                                ))}
                            </VStack>
                        </SortableContext>
                    </DndContext>

                    {/* Empty State */}
                    {todos.length === 0 && (
                        <Box
                            textAlign="center"
                            py={12}
                            px={6}
                            bg={{ base: 'white', _dark: 'gray.800' }}
                            borderRadius="lg"
                            borderWidth="2px"
                            borderStyle="dashed"
                            borderColor={{ base: 'gray.300', _dark: 'gray.700' }}
                        >
                            <Text fontSize="lg" color={{ base: 'gray.500', _dark: 'gray.400' }} mb={4}>
                                Your todo list is empty
                            </Text>
                            <Text fontSize="sm" color={{ base: 'gray.400', _dark: 'gray.500' }}>
                                Click &quot;Add Todo&quot; above to create your first task
                            </Text>
                        </Box>
                    )}
                </VStack>
            </Container>

            {/* Edit Drawer */}
            <TodoDrawer
                isOpen={isDrawerOpen}
                onClose={handleCloseDrawer}
                todo={selectedTodo}
                onSave={handleSaveTodo}
                onDelete={handleDeleteTodo}
            />
        </Box>
    );
}
