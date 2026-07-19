import { Card as MuiCard } from '@mui/material';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';

import { useStyles } from './Card.styles';
import { CardProps } from './Card.types';

export const Card = (props: CardProps) => {
    const {
        cardContent,
        cardMedia,
        className,
        applyShadow,
        borderRadius,
        ...cardProps
    } = props;
    const { classes, cx } = useStyles({ applyShadow, borderRadius });

    return (
        <MuiCard className={cx(classes.card, className)} {...cardProps}>
            {cardMedia && (
                <CardMedia {...cardMedia} className={cardMedia.className} />
            )}
            {cardContent && <CardContent>{cardContent}</CardContent>}
        </MuiCard>
    );
};
