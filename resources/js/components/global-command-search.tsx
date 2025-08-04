'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SearchResult } from '@/types'; // Ensure this import is correct
import { Link } from '@inertiajs/react';
import { SearchIcon } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

const GlobalCommandSearch: React.FC = () => {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const debounce = (func: (...args: any[]) => void, delay: number) => {
        let timeout: NodeJS.Timeout;
        return (...args: any[]) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => func(...args), delay);
        };
    };

    const fetchResults = useCallback(async (searchQuery: string) => {
        if (searchQuery.trim().length === 0) {
            setResults([]);
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch(`/api/dashboard/search?query=${encodeURIComponent(searchQuery)}`);
            if (!response.ok) {
                console.error(`HTTP error! status: ${response.status}`);
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: SearchResult[] = await response.json();

            // --- DEBUGGING: Log API Search Results Data ---
            console.log('API Search Results Data for query:', searchQuery, data);
            // --- END DEBUGGING ---

            setResults(data);
        } catch (error) {
            console.error('Error fetching search results:', error);
            setResults([]);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const debouncedFetchResults = useCallback(debounce(fetchResults, 300), [fetchResults]);

    useEffect(() => {
        if (query.trim().length > 0) {
            debouncedFetchResults(query);
        } else {
            setResults([]);
        }
    }, [query, debouncedFetchResults]);

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((prev) => !prev);
            }
        };
        document.addEventListener('keydown', down);
        return () => document.removeEventListener('keydown', down);
    }, []);

    return (
        <>
            <Button
                variant="outline"
                className="group flex w-full items-center justify-between gap-2 bg-background px-3 py-2 text-sm text-muted-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-1 focus-visible:ring-ring md:w-64 lg:w-80"
                onClick={() => setOpen(true)}
            >
                <div className="flex items-center gap-2">
                    <SearchIcon className="h-4 w-4" />
                    <span>Search prescriptions, medicines...</span>
                </div>
                <kbd className="pointer-events-none inline-flex h-5 items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100 select-none">
                    <span className="text-xs">⌘</span>K
                </kbd>
            </Button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="fixed top-[50%] left-[50%] z-50 grid w-full max-w-xl translate-x-[-50%] translate-y-[-50%] gap-0 overflow-hidden rounded-lg border bg-background p-0 shadow-lg sm:rounded-lg">
                    <DialogTitle className="sr-only">Global Search</DialogTitle>
                    <DialogDescription className="sr-only">Search for prescriptions and medicines.</DialogDescription>

                    <Command shouldFilter={false} className="h-full">
                        <div className="px-4 py-3">
                            <CommandInput
                                placeholder="Search prescriptions, medicines..."
                                value={query}
                                onValueChange={setQuery}
                                className="h-10 border-none text-base focus-visible:ring-0"
                                autoFocus
                            />
                        </div>
                        <ScrollArea className="max-h-[300px] rounded-md">
                            <CommandList className="overflow-visible p-2">
                                {isLoading && query.trim().length > 0 && (
                                    <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
                                        <span>Searching...</span>
                                    </div>
                                )}
                                {!isLoading && results.length === 0 && query.trim().length > 0 && (
                                    <CommandEmpty className="flex items-center justify-center py-8 text-sm">
                                        No results found for <span className="ml-1 font-medium">"{query}"</span>
                                    </CommandEmpty>
                                )}
                                {!isLoading && query.trim().length === 0 && (
                                    <CommandEmpty className="flex items-center justify-center py-8 text-sm text-muted-foreground">
                                        Type to search...
                                    </CommandEmpty>
                                )}

                                {results.length > 0 && (
                                    <CommandGroup heading="Results" className="p-1">
                                        {results.map((result) => {
                                            // --- DEBUGGING: Check result.link BEFORE rendering Link component ---
                                            if (result.link === null || result.link === undefined) {
                                                console.error(
                                                    `🚨 ERROR: Search result item has a null/undefined 'link' property!`,
                                                    `Item Details: Type=${result.type}, ID=${result.id}, Title=${result.title}`,
                                                    result,
                                                );
                                                // Fallback UI: Render an error message instead of the link
                                                return (
                                                    <CommandItem
                                                        key={`${result.type}-${result.id}-error`} // Unique key for error item
                                                        className="group flex items-center justify-between rounded-md bg-red-50 px-3 py-2 text-sm text-red-700 hover:bg-red-100"
                                                    >
                                                        <div className="min-w-0 flex-1">
                                                            <div className="font-medium">Error: Missing Link for "{result.title || 'Untitled'}"</div>
                                                            <div className="truncate text-xs text-red-500">
                                                                Check backend API response for this item.
                                                            </div>
                                                        </div>
                                                        <Badge variant="destructive" className="ml-2 shrink-0">
                                                            API Error
                                                        </Badge>
                                                    </CommandItem>
                                                );
                                            }
                                            // --- END DEBUGGING ---

                                            return (
                                                <CommandItem
                                                    key={`${result.type}-${result.id}`}
                                                    className="group flex items-center justify-between rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
                                                >
                                                    <Link
                                                        href={result.link} // We now know this is a string due to the check above
                                                        className="flex w-full items-center justify-between"
                                                        onClick={() => {
                                                            setOpen(false);
                                                            setQuery('');
                                                            setResults([]);
                                                        }}
                                                    >
                                                        <div className="min-w-0 flex-1">
                                                            <div className="font-medium text-ellipsis">{result.title}</div>
                                                            {result.description && (
                                                                <div className="truncate text-xs text-muted-foreground">{result.description}</div>
                                                            )}
                                                            {result.type === 'Medicine' && result.prescription_title && (
                                                                <div className="mt-1 text-xs text-muted-foreground">
                                                                    From Prescription: {result.prescription_title}
                                                                </div>
                                                            )}
                                                        </div>
                                                        <Badge variant="secondary" className="ml-2 shrink-0">
                                                            {result.type}
                                                        </Badge>
                                                    </Link>
                                                </CommandItem>
                                            );
                                        })}
                                    </CommandGroup>
                                )}
                            </CommandList>
                        </ScrollArea>
                    </Command>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default GlobalCommandSearch;
