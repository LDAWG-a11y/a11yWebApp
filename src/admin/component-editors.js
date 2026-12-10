{
  const markdownWidget = CMS.getWidget('markdown');
  const stopPropagation = event => event.stopPropagation();

  const ComponentMarkdownControl = createClass({
    focus() {
      this.control.focus();
    },

    render() {
      return h('div', {
        className: 'cms-component-editor',
        role: 'region',
        'aria-label': `${this.props.field.get('label', 'Content')} editor`,
        tabIndex: 0,
        onClick: stopPropagation,
        onFocus: stopPropagation,
        onKeyDown: stopPropagation,
      }, h(markdownWidget.control, {
        ...this.props,
        ref: control => { this.control = control; },
      }));
    },
  });

  const GuideMarkdownControl = createClass({
    getInitialState() {
      return { editingComponent: false };
    },

    focus() {
      this.control.focus();
    },

    onEditorInteraction(event) {
      if (!event.target.closest('[data-slate-editor]')) return;
      const editingComponent = !!event.target.closest('[data-slate-void]');
      if (editingComponent !== this.state.editingComponent) {
        this.setState({ editingComponent });
      }
    },

    render() {
      return h('div', {
        onFocusCapture: this.onEditorInteraction,
        onMouseDownCapture: this.onEditorInteraction,
      },
      this.state.editingComponent && h('p', { role: 'status' },
        'Editing a component: use the toolbar inside its content editor. The main formatting toolbar is disabled.',
      ),
      h(markdownWidget.control, {
        ...this.props,
        isDisabled: this.props.isDisabled || this.state.editingComponent,
        ref: control => { this.control = control; },
      }));
    },
  });

  CMS.registerWidget('component-markdown', ComponentMarkdownControl, markdownWidget.preview, markdownWidget.schema);
  CMS.registerWidget('guide-markdown', GuideMarkdownControl, markdownWidget.preview, markdownWidget.schema);
}
