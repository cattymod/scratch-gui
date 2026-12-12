import React from 'react';
import {FormattedMessage} from 'react-intl';
import styles from './removed-trademarks.css';

const RemovedTrademarks = () => (
<div className={styles.removedTrademarks}>
    Some items that contained Scratch trademarks are no longer listed here.
    However, you could{' '}
    <a
        href="https://studio.cattymod.app/fullscreen?size=640x360&project_url=https://u1.padletusercontent.com/uploads/padlet-uploads-usc1/3918208909/2e1a509e0c7abd1f6a9f5908df66ecc2/trademarks2.cmp?token=doZdKTe4d7Q3wFJDEwdrd2b22QnXFVHfEUPrJfMD2ik-KE53K7Uq0ldADYusYZJYMlotL_M5NU0T44xC26qcMHz6x7i6GJIZulwb-jjrtksdWrFrRPH-GIf5lIgr359XgJe7CrvX_z2fbxXLrJAgn2Y2iva5LrDjt13d6HYYhD2GbpXvURBBWwnAa0ol9kFF1XC2OUjPUzpRTAMg1qIRjuVTZLVMx0togQo_4s3aaASxYSu6rJk_IhnN3BeQZ3Gl"
        target="_blank"
        rel="noopener noreferrer"
    >
        download them
    </a>.
</div>);

export default RemovedTrademarks;
