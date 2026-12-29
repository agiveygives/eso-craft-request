import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { useIntl } from 'react-intl';
import SwipeableDrawer from '@material-ui/core/SwipeableDrawer';
import Divider from '@material-ui/core/Divider';
import IconButton from '@material-ui/core/IconButton';
import ChevronRightIcon from '@material-ui/icons/ChevronRight';
import GetAppIcon from '@material-ui/icons/GetApp';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableRow from '@material-ui/core/TableRow';
import ToggleHeader from '../ToggleHeader/ToggleHeader';
import { english } from '../../i18n/translations';
import useStyles from './styles';
import propTypes from './propTypes';

const MatsDrawer = ({
  open, setDrawerOpen, width, materials, traits, styles, qualityMats, glyphMats,
}) => {
  const classes = useStyles(width)();
  const intl = useIntl();
  const [totalEquipementMats, setTotalEquipmentMats] = useState([]);
  const [totalTraitMats, setTotalTraitMats] = useState([]);
  const [totalStyleMats, setTotalStyleMats] = useState([]);
  const [totalQualityMats, setTotalQualityMats] = useState([]);
  const [totalGlyphMats, setTotalGlyphMats] = useState([]);

  useEffect(() => {
    let newTotal = [];

    materials.forEach((material) => {
      const updateIndex = newTotal.findIndex((mat) => mat.type === material.type);

      if (updateIndex >= 0) {
        newTotal[updateIndex].count += material.count;
      } else {
        newTotal.push({ type: material.type, count: material.count });
      }
    });

    newTotal = newTotal.sort((a, b) => (a.type > b.type ? 1 : -1));

    setTotalEquipmentMats(newTotal);
  }, [materials]);

  useEffect(() => {
    let newTotal = [];

    traits.forEach((trait) => {
      const updateIndex = newTotal.findIndex((mat) => mat.stone === trait.stone);

      if (updateIndex >= 0) {
        newTotal[updateIndex].count += 1;
      } else {
        newTotal.push({ stone: trait.stone, count: 1 });
      }
    });

    newTotal = newTotal.sort((a, b) => (a.stone > b.stone ? 1 : -1));

    setTotalTraitMats(newTotal);
  }, [traits]);

  useEffect(() => {
    let newTotal = [];

    styles.forEach((style) => {
      const updateIndex = newTotal.findIndex((mat) => mat.stone === style.stone);

      if (updateIndex >= 0) {
        newTotal[updateIndex].count += 1;
      } else {
        newTotal.push({ stone: style.stone, count: 1 });
      }
    });

    newTotal = newTotal.sort((a, b) => (a.stone > b.stone ? 1 : -1));

    setTotalStyleMats(newTotal);
  }, [styles]);

  useEffect(() => {
    let newTotal = [];

    qualityMats.forEach((qualityMat) => {
      const updateIndex = newTotal.findIndex((newMat) => newMat.material === qualityMat.material);

      if (updateIndex >= 0) {
        newTotal[updateIndex].count += qualityMat.count;
      } else {
        newTotal.push({ material: qualityMat.material, count: qualityMat.count });
      }

      newTotal = newTotal.sort((a, b) => (a.count > b.count ? 1 : -1));
    });

    setTotalQualityMats(newTotal);
  }, [qualityMats]);

  useEffect(() => {
    const newTotal = [];

    glyphMats.essenceRunes.forEach((essenceRune) => {
      const potencyRune = glyphMats.potencyRunes.find((rune) => rune.piece === essenceRune.piece);
      const aspectRune = glyphMats.aspectRunes.find((rune) => rune.piece === essenceRune.piece);

      if (potencyRune && aspectRune) {
        const essenceIndex = newTotal.findIndex((rune) => rune.name === essenceRune.name);
        if (essenceIndex < 0) {
          newTotal.push({ name: essenceRune.name, count: 1 });
        } else {
          newTotal[essenceIndex].count += 1;
        }

        const potencyIndex = newTotal.findIndex((rune) => rune.name === potencyRune.name);
        if (potencyIndex < 0) {
          newTotal.push({ name: potencyRune.name, count: 1 });
        } else {
          newTotal[potencyIndex].count += 1;
        }

        const aspectIndex = newTotal.findIndex((rune) => rune.name === aspectRune.name);
        if (aspectIndex < 0) {
          newTotal.push({ name: aspectRune.name, count: 1 });
        } else {
          newTotal[aspectIndex].count += 1;
        }
      }
    });

    setTotalGlyphMats(newTotal);
  }, [glyphMats.essenceRunes, glyphMats.potencyRunes, glyphMats.aspectRunes]);

  const getSection = (titleId, totals, field) => ({
    title: intl.formatMessage({ id: titleId }),
    rows: totals.map(({ count, [field]: id }) => ({
      id,
      count,
      name: intl.messages[id] ? intl.formatMessage({ id }) : english[id] || id,
    })),
  });

  const sections = [
    getSection('materialsList.equipment', totalEquipementMats, 'type'),
    getSection('common.quality', totalQualityMats, 'material'),
    getSection('materialsList.traits', totalTraitMats, 'stone'),
    getSection('materialsList.styles', totalStyleMats, 'stone'),
    getSection('materialsList.glyphRunes', totalGlyphMats, 'name'),
  ].filter(({ rows }) => rows.length);

  const exportText = sections.map(({ title, rows }) => (
    [title, ...rows.map(({ count, name }) => `${count} × ${name}`)].join('\n')
  )).join('\n\n');

  const generateMaterialSection = ({ title, rows }) => (
    <ToggleHeader key={title} paddingTop="1rem" className={classes.section} align="left" variant="h5" title={title}>
      <Table className={classes.table} size="small">
        <TableBody>
          {rows.map(({ id, count, name }) => (
            <TableRow key={id}>
              <TableCell align="left">
                <Typography variant="h6" className={classes.primaryText}>
                  {count}
                </Typography>
              </TableCell>
              <TableCell align="right">
                <Typography variant="h6" className={classes.primaryText}>
                  {name}
                </Typography>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ToggleHeader>
  );

  return (
    <SwipeableDrawer
      className={classes.drawer}
      anchor="right"
      open={open}
      classes={{
        paper: classes.drawerPaper,
      }}
      onClose={() => setDrawerOpen(false)}
      onOpen={() => setDrawerOpen(true)}
    >
      <div className={classes.drawerHeader}>
        <IconButton aria-label={intl.formatMessage({ id: 'materialsList.close' })} onClick={() => setDrawerOpen(false)}>
          <ChevronRightIcon className={classes.closeIcon} />
        </IconButton>
        <Button
          variant="contained"
          className={classes.exportButton}
          startIcon={<GetAppIcon />}
          disabled={!exportText}
          download="eso-materials.txt"
          href={exportText ? `data:text/plain;charset=utf-8,${encodeURIComponent(exportText)}` : undefined}
        >
          {intl.formatMessage({ id: 'materialsList.export' })}
        </Button>
        <Button variant="contained" className={classes.sendToDiscord}>
          Send To Discord
        </Button>
      </div>
      <Divider />
      {sections.length ? sections.map(generateMaterialSection) : (
        <Typography className={classes.emptyList}>
          {intl.formatMessage({ id: 'materialsList.empty' })}
        </Typography>
      )}
    </SwipeableDrawer>
  );
};

MatsDrawer.propTypes = propTypes;

MatsDrawer.defaultProps = {
  width: '20%',
};

const mapStateToProps = (state) => ({
  materials: state.materials,
  traits: state.traits,
  styles: state.styles,
  qualityMats: state.quality,
  glyphMats: {
    essenceRunes: state.glyphMaterials.essenceRunes,
    potencyRunes: state.glyphMaterials.potencyRunes,
    aspectRunes: state.glyphMaterials.aspectRunes,
  },
});

export default connect(mapStateToProps)(MatsDrawer);
