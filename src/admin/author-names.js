{
  const objectWidget = CMS.getWidget('object');
  const normalizeName = value => value.trim().normalize('NFKD')
    .replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

  class AuthorNameControl extends objectWidget.control {
    componentDidMount() {
      super.componentDidMount?.();
      CMS.registerEventListener({ name: 'preSave', handler: this.assignUsername });
    }

    componentWillUnmount() {
      CMS.removeEventListener({ name: 'preSave', handler: this.assignUsername });
      super.componentWillUnmount?.();
    }

    assignUsername = async ({ entry }) => {
      if (entry.get('collection') !== 'authors') return;

      const data = entry.get('data');
      if (!entry.get('newRecord')) {
        if (!data.get('key')) {
          throw new Error('This saved author is missing a username. Ask an administrator to repair the author record.');
        }
        return;
      }

      const first = normalizeName(data.getIn(['name', 'first'], ''));
      const last = normalizeName(data.getIn(['name', 'last'], ''));
      if (!first || !last) {
        throw new Error('Enter a first and last name containing letters or numbers before saving the author.');
      }

      // Discard cached query results so sequential author creations see newly published usernames.
      this.props.clearSearch();
      const result = await this.props.query(this.props.forID, 'authors', ['key'], '');
      if (!Array.isArray(result?.payload?.hits)) {
        throw new Error('Could not check existing author usernames. Try saving again.');
      }

      const used = new Set();
      for (const author of result.payload.hits) {
        if (typeof author.data?.key !== 'string' || !author.data.key.trim()) {
          throw new Error('An existing author is missing a valid username. Ask an administrator to repair it before creating another author.');
        }
        used.add(author.data.key.toLowerCase());
        if (author.slug) used.add(author.slug.toLowerCase());
      }

      const base = `${Array.from(first)[0]}${last}`;
      let username = base;
      let suffix = 1;
      while (used.has(username)) {
        username = `${base}${suffix++}`;
      }
      return data.set('key', username);
    };
  }

  CMS.registerWidget({
    name: 'author-name',
    controlComponent: AuthorNameControl,
    previewComponent: objectWidget.preview,
    schema: objectWidget.schema,
    allowMapValue: objectWidget.allowMapValue,
  });
}
