import { ChangeEvent, useState } from 'react';
import Typography from '@material-ui/core/Typography';
import IconButton from '@material-ui/core/IconButton';
import MUIDrawer from '@material-ui/core/Drawer';
import Switch from '@material-ui/core/Switch';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Grid from '@material-ui/core/Grid';
import { makeStyles, createStyles, Theme } from '@material-ui/core/styles';
import Close from '@material-ui/icons/Close';
import { KomodorDrawerProps, KomodorDrawerContentProps } from '../../types.ts';

import { StructuredMetadataTable } from '@backstage/core-components';

import { Button, withStyles } from '@material-ui/core';

const useDrawerStyles = makeStyles((theme: Theme) =>
  createStyles({
    paper: {
      width: '50%',
      justifyContent: 'space-between',
      padding: theme.spacing(2.5),
    },
  }),
);

const useDrawerContentStyles = makeStyles((_: Theme) =>
  createStyles({
    header: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    errorMessage: {
      marginTop: '1em',
      marginBottom: '1em',
    },
    options: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    icon: {
      fontSize: 20,
    },
    content: {
      height: '80%',
    },
  }),
);

function cleanMetadata(obj: any) {
  const replacer = (key: string, value: any) => {
    if (key === 'tableData') return undefined;
    if (String(value) === 'null' || String(value) === 'undefined') {
      return undefined;
    }
    return value;
  };

  return JSON.parse(JSON.stringify(obj, replacer));
}

const DrawerButton = withStyles({
  root: {
    padding: '6px 5px',
  },
  label: {
    textTransform: 'none',
  },
})(Button);

const KomodorDrawerContent = ({
  toggleDrawer,
  object,
  renderObject,
  kind,
  title,
}: KomodorDrawerContentProps) => {
  const [isJSON, setIsJSON] = useState<boolean>(false);
  const classes = useDrawerContentStyles();

  return (
    <>
      <div className={classes.header}>
        <Grid container justifyContent="flex-start" alignItems="flex-start">
          <Grid item xs={11}>
            <Typography variant="h5">
              {title ?? object?.title ?? 'UNKNOWN NAME'}
            </Typography>
          </Grid>
          <Grid item xs={1}>
            <IconButton
              key="dismiss"
              title="Close the drawer"
              onClick={e => toggleDrawer(e, false)}
              color="inherit"
            >
              <Close className={classes.icon} />
            </IconButton>
          </Grid>
          <Grid item xs={11}>
            <Typography color="textSecondary" variant="body1">
              {kind}
            </Typography>
          </Grid>
          <Grid item xs={11}>
            <FormControlLabel
              control={
                <Switch
                  checked={isJSON}
                  onChange={event => {
                    setIsJSON(event.target.checked);
                  }}
                  name="JSON"
                />
              }
              label="JSON"
            />
          </Grid>
        </Grid>
      </div>
      <div className={classes.content}>
        {isJSON && <pre>{JSON.stringify(object, null, 2)}</pre>}
        {!isJSON && (
          <StructuredMetadataTable
            metadata={renderObject(cleanMetadata(object))}
            options={{ nestedValuesAsYaml: true }}
          />
        )}
      </div>
    </>
  );
};

export const Drawer = ({
  object,
  renderObject,
  kind,
  buttonVariant = 'subtitle2',
  expanded = false,
  title,
  children,
}: KomodorDrawerProps) => {
  const [isOpen, setIsOpen] = useState(expanded);
  const classes = useDrawerStyles();

  const toggleDrawer = (e: ChangeEvent<{}>, newValue: boolean) => {
    e.stopPropagation();
    setIsOpen(newValue);
  };

  return (
    <>
      <DrawerButton
        onClick={e => toggleDrawer(e, true)}
        onFocus={event => event.stopPropagation()}
      >
        {children === undefined ? (
          <Typography variant={buttonVariant}>
            {object.metadata?.name ?? 'unknown object'}
          </Typography>
        ) : (
          children
        )}
      </DrawerButton>
      <MUIDrawer
        classes={{
          paper: classes.paper,
        }}
        anchor="right"
        open={isOpen}
        onClose={(e: any) => toggleDrawer(e, false)}
        onClick={(event: { stopPropagation: () => any }) =>
          event.stopPropagation()
        }
      >
        <KomodorDrawerContent
          kind={kind}
          toggleDrawer={toggleDrawer}
          object={object}
          renderObject={renderObject}
          title={title}
        />
      </MUIDrawer>
    </>
  );
};
