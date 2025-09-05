import { PageEvent } from "@angular/material/paginator";
import { MatSort, SortDirection } from "@angular/material/sort";
import { BehaviorSubject, Observable } from "rxjs";

export class Page {
    content!: any[];
    pageable: any; // You may need to define this type based on your API response
    totalElements!: number;
    totalPages!: number;
    last!: boolean;
    size!: number;
    number!: number;
    sort: any;
    numberOfElements!: number;
    first!: boolean;
    empty!: boolean;
}

export class Pagination {
    public pageSizeOptions = [25, 50, 75, 100];
    public page!: PageEvent;
    public sort!: MatSort;
    public activeColumn!: string; // Sort column name
    public direction!: SortDirection;
    public lastModifiedObject: any;
    public nonPageableObj: any;
    public url!: string;
    public searchValue!: string;
    public isHighlight = false;
    public searchColumn!: string; // Pagination search column name
    public filterData = new BehaviorSubject<Map<string, string>>(new Map()); // Filter data as map object
    public dataList$!: Observable<any[]>;
}