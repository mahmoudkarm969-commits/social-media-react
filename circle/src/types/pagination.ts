export interface pagination  {
    currentPage: number;
    numberOfPage: number;
    limit: number;
    nextPage: number | null;
    photo: number;

}


export interface commentsPagination {
    currentPage: number;
    limit: number;
    total: number;
    numberOfPages: number;
}