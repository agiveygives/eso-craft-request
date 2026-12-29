import { makeStyles } from '@material-ui/core/styles';

const useStyles = (drawerWidth) => makeStyles((theme) => ({
  drawer: {
    '@media screen and (min-width: 1500px)': {
      width: drawerWidth,
    },
    flexShrink: 0,
  },
  drawerPaper: {
    '@media screen and (min-width: 1500px)': {
      width: drawerWidth,
    },
    backgroundColor: '#2f3136',
    minWidth: 'min(17rem, 100vw)',
    maxWidth: '100vw',
  },
  drawerHeader: {
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
    justifyContent: 'flex-start',
  },
  closeIcon: {
    color: '#fafafa',
  },
  exportButton: {
    minHeight: 44,
    marginLeft: 'auto',
    marginRight: theme.spacing(1),
    '&.Mui-focusVisible': {
      outline: '2px solid #fafafa',
      outlineOffset: 2,
    },
    '&.Mui-disabled': {
      backgroundColor: '#40444b',
      color: '#b9bbbe',
    },
  },
  emptyList: {
    color: '#dcddde',
    padding: theme.spacing(3),
    maxWidth: '16rem',
  },
  primaryText: {
    color: '#dcddde',
    paddingRight: '1.5rem',
  },
  sendToDiscord: {
    display: 'none',
  },
  table: {
    minWidth: '100%',
  },
  section: {
    paddingTop: '1rem',
  },
}));

export default useStyles;
