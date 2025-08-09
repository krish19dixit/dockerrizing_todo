import { useState } from "react";
import { Plus, Check, X, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState("");

  const addTodo = () => {
    if (inputValue.trim() !== "") {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: inputValue.trim(),
          completed: false,
        },
      ]);
      setInputValue("");
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="rounded-full bg-primary p-3 shadow-lg">
              <List className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-bold text-foreground">Todo Mate</h1>
          </div>
          <p className="text-muted-foreground">
            Keep track of your tasks with ease
          </p>
        </div>

        {/* Add Todo */}
        <Card className="mb-6 border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex gap-3">
              <Input
                placeholder="Add a new todo..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addTodo()}
                className="flex-1 border-0 bg-muted text-lg"
              />
              <Button
                onClick={addTodo}
                className="px-6 py-3 shadow-md transition-all hover:shadow-lg hover:scale-105"
              >
                <Plus className="h-5 w-5" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        {totalCount > 0 && (
          <div className="mb-6 text-center">
            <div className="inline-flex items-center gap-4 rounded-full bg-card px-6 py-3 shadow-md">
              <span className="text-sm text-muted-foreground">
                {completedCount} of {totalCount} completed
              </span>
              <div className="h-2 w-24 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-todo-complete transition-all duration-300"
                  style={{
                    width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Todo List */}
        <div className="space-y-3">
          {todos.length === 0 ? (
            <Card className="border-0 shadow-md">
              <CardContent className="p-8 text-center">
                <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-muted/50 flex items-center justify-center">
                  <List className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">
                  No todos yet. Add one above to get started!
                </p>
              </CardContent>
            </Card>
          ) : (
            todos.map((todo) => (
              <Card
                key={todo.id}
                className={cn(
                  "border-0 shadow-md transition-all duration-300 hover:shadow-lg",
                  todo.completed && "opacity-75"
                )}
              >
                <CardContent className="flex items-center gap-4 p-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleTodo(todo.id)}
                    className={cn(
                      "h-6 w-6 rounded-full border-2 p-0 transition-all hover:scale-110",
                      todo.completed
                        ? "border-todo-complete bg-todo-complete text-white"
                        : "border-muted-foreground/30 hover:border-todo-complete"
                    )}
                  >
                    {todo.completed && <Check className="h-3 w-3" />}
                  </Button>
                  <span
                    className={cn(
                      "flex-1 text-lg transition-all",
                      todo.completed
                        ? "text-muted-foreground line-through"
                        : "text-foreground"
                    )}
                  >
                    {todo.text}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteTodo(todo.id)}
                    className="h-8 w-8 p-0 text-muted-foreground hover:bg-destructive hover:text-destructive-foreground hover:scale-110 transition-all"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}