export interface Team {
    id: number;
    name: string;
    fullName: string;
    logo: string;
    conference: 'AFC' | 'NFC';
    division: 'North' | 'South' | 'East' | 'West';
    wins: number;
    losses: number;
    ties: number;
    rank: number;
    playoffStatus: 'Eliminated' | 'Clinched Division' | 'Clinched Playoff' | 'In the Hunt';
    lastFive: string[];
    season: {
        year: number;
        pointsFor: number;
        pointsAgainst: number;
    };
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

export interface NflQueryParams {
    page: number;
    pageSize: number;
    conference?: 'AFC' | 'NFC';
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    search?: string;
}

export type PaginatedTeams = PaginatedResponse<Team>;
