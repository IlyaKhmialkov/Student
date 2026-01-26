const routes = {
  movies: '/movies',
  actors: '/actors',
  directors: '/directors',
  detailedMovie: '/movies/:id',
  detailedActor: '/actors/:id',
  detailedDirector: '/directors/:id',
  favorites: '/favorites',
  login: '/login',
  registration: '/registration',
  account: '/account',
} as const;

export default routes;
