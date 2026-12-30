import type { Category } from "../api";

export type Sort = 'default' | 'asc' | 'desc';

interface Props {
    categories: Category[];
    category: string;
    setCategory: (category: string) => void;
    sort: Sort;
    setSort: (sort: Sort) => void;
    count: number;
}

export default function ProductFilters({ categories, category, setCategory, sort, setSort, count }: Props) {
    return (
        <div className="filters">
            <select value={category} onChange={e => setCategory(e.target.value)}>
                <option value="">All categories</option>
                {categories.map(c => <option key={c.id} value={c['@id']}>{c.name}</option>)}
            </select>
            <select value={sort} onChange={e => setSort(e.target.value as Sort)}>
                <option value="default">Default</option>
                <option value="asc">Price: low to high</option>
                <option value="desc">Price: high to low</option>
            </select>
            <span>{count} products</span>
        </div>
    )
}
