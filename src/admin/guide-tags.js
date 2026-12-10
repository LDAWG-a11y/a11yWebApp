{
  const normalizeTag = value => value.trim().replace(/\s+/g, ' ');
  const publishedKey = 'guide-tags-published';

  CMS.registerEventListener({
    name: 'postPublish',
    handler: ({ entry }) => {
      if (entry.get('collection') === 'guideTags' && entry.get('slug') === 'catalogue') {
        try {
          localStorage.setItem(publishedKey, crypto.randomUUID());
        } catch (error) {
          console.error('Could not notify other tabs that guide tags were published.', error);
          alert('The tags were published, but other tabs could not be notified. Refresh the guide page to use them.');
        }
      }
    },
  });

  class GuideTagRelationControl extends CMS.getWidget('relation').control {
    constructor(props) {
      super(props);
      const selected = props.value ? props.value.toArray() : [];
      this.state = {
        ...this.state,
        initialOptions: selected.map(tag => ({ value: tag, label: tag, data: { tags: selected } })),
        catalogueOptions: [],
        catalogueError: '',
        loadingCatalogue: true,
      };
      this.refreshId = 0;
    }

    componentDidMount() {
      this.mounted = true;
      window.addEventListener('storage', this.onCataloguePublished);
      this.refreshCatalogue();
    }

    componentWillUnmount() {
      this.mounted = false;
      window.removeEventListener('storage', this.onCataloguePublished);
    }

    shouldComponentUpdate() {
      return true;
    }

    onCataloguePublished = event => {
      if (event.key === publishedKey && event.newValue) {
        this.refreshCatalogue();
      }
    };

    refreshCatalogue = async () => {
      const refreshId = ++this.refreshId;
      this.setState({ loadingCatalogue: true, catalogueError: '' });
      try {
        const entry = await this.props.loadEntry('guideTags', 'catalogue');
        if (!Array.isArray(entry.data.tags) || !entry.data.tags.every(tag => typeof tag === 'string')) {
          throw new Error('The guide tag catalogue has an invalid format.');
        }
        const selected = this.props.value ? this.props.value.toArray() : [];
        const tags = [...new Set([...entry.data.tags, ...selected])];
        const options = tags.map(tag => ({ value: tag, label: tag, data: entry.data }));
        if (this.mounted && refreshId === this.refreshId) {
          this.setState({
            initialOptions: options,
            catalogueOptions: options,
            loadingCatalogue: false,
          });
        }
      } catch (error) {
        console.error('Could not load the guide tag catalogue.', error);
        if (this.mounted && refreshId === this.refreshId) {
          this.setState({ loadingCatalogue: false, catalogueError: 'Could not load guide tags. Try again.' });
        }
      }
    };

    loadCatalogueOptions = (term, callback) => {
      const query = term.toLowerCase();
      const options = this.state.catalogueOptions.filter(option => {
        let index = 0;
        for (const character of option.label.toLowerCase()) {
          if (character === query[index]) index++;
        }
        return index === query.length;
      });
      callback(options.slice(0, this.props.field.get('options_length', 20)));
    };

    render() {
      const relation = super.render();
      return h('div', {},
        h(relation.type, {
          ...relation.props,
          cacheOptions: this.state.catalogueOptions,
          defaultOptions: this.state.catalogueOptions.slice(0, this.props.field.get('options_length', 20)),
          loadOptions: this.loadCatalogueOptions,
          isLoading: this.state.loadingCatalogue,
        }),
        this.state.catalogueError && h('div', { role: 'alert' },
          this.state.catalogueError,
          h('button', { type: 'button', onClick: this.refreshCatalogue }, 'Retry'),
        ),
      );
    }
  }

  const GuideTagListControl = createClass({
    getInitialState() {
      return { newTag: '', message: '' };
    },

    isValid() {
      if (!this.props.value) {
        return { error: { message: 'The tag catalogue could not be loaded.' } };
      }
      if (normalizeTag(this.state.newTag)) {
        return { error: { message: 'Add the new tag before publishing, or clear the input.' } };
      }
      return { error: false };
    },

    addTag() {
      const tag = normalizeTag(this.state.newTag);
      if (!tag) {
        this.setState({ message: 'Enter a tag name.' });
        return;
      }
      if (!this.props.value) {
        this.setState({ message: 'The tag catalogue could not be loaded.' });
        return;
      }
      if (this.props.value.some(existing => normalizeTag(existing).toLowerCase() === tag.toLowerCase())) {
        this.setState({ message: 'This tag already exists.' });
        return;
      }
      this.props.onChange(this.props.value.push(tag));
      this.setState({ newTag: '', message: `Added "${tag}". Publish the catalogue to make it available.` });
    },

    render() {
      const tags = this.props.value ? this.props.value.toArray() : [];
      return h('div', {},
        h('input', {
          id: this.props.forID,
          className: this.props.classNameWrapper,
          type: 'text',
          value: this.state.newTag,
          onChange: event => this.setState({ newTag: event.target.value, message: '' }),
          onKeyDown: event => {
            if (event.key === 'Enter') {
              event.preventDefault();
              this.addTag();
            }
          },
        }),
        h('button', { className: 'guide-tags__add-button', type: 'button', onClick: this.addTag }, 'Add tag'),
        h('p', { role: 'status' }, this.state.message),
        h('h2', { className: 'guide-tags__existing' }, 'Existing tags'),
        h('ul', { className: 'guide-tags__list' }, tags.map(tag => h('li', { key: tag }, tag))),
      );
    },
  });

  CMS.registerWidget('guide-tag-list', GuideTagListControl);
  CMS.registerWidget(
    'guide-tag-relation',
    GuideTagRelationControl,
    ({ value }) => h('div', {}, value ? value.join(', ') : ''),
    CMS.getWidget('relation').schema,
  );
}
