export type HomeRelease = {
	id: string;
	product: 'mupen64' | 'redux' | 'ugui';
	title: string;
	date: string | null;
	summary: string;
};

export type HomePageData = {
	releases: HomeRelease[];
};
