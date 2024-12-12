import { Range } from '../../range.js';
import { Scale } from '../../../scale/scale.js';
import { TrackPartLibrary } from '../../../part/track/trackpartlibrary.js';
import { StraightPart } from '../../../part/track/straightpart.js';
import { CurvedPart } from '../../../part/track/curvedpart.js';
import { FlexiblePart } from '../../../part/track/flexiblepart.js';
import { PointPart } from '../../../part/track/pointpart.js';
import { CrossoverPart } from '../../../part/track/crossoverpart.js';
import { RailType } from '../../../part/track/rail/railpart.js';
import { StraightRailPart } from '../../../part/track/rail/straightrailpart.js';
import { CurvedRailPart } from '../../../part/track/rail/curvedrailpart.js';
import { Manufacturer } from '../../../manufacturer/manufacturer.js';

export class HornbyOO extends Range {
    constructor(owner: Manufacturer) {
        const ooScale = new Scale('OO', '1:76', 50, 2.6, 16.5, 2, 30, 5); // Update railWidth to 2.6mm, sleeperWidth to 2, sleeperLength to 30, and sleeperGap to 5
        const trackLibrary = new TrackPartLibrary('Hornby', ooScale);

        super(owner, 'HornbyOO', ooScale, trackLibrary);

        // Populate the trackLibrary with Hornby track pieces
        this.trackLibrary.addTrack(new StraightPart('R600', 'R600 Straight Track', owner, this, [new StraightRailPart(RailType.Inner, 168), new StraightRailPart(RailType.Outer, 168)], 'src/application/range/oo/hornby/icon/r600.png'));
        this.trackLibrary.addTrack(new StraightPart('R601', 'R601 Double Straight', owner, this, [new StraightRailPart(RailType.Inner, 335), new StraightRailPart(RailType.Outer, 335)], 'src/application/range/oo/hornby/icon/r601.png'));
        this.trackLibrary.addTrack(new StraightPart('R603', 'R603 Long Straight', owner, this, [new StraightRailPart(RailType.Inner, 670), new StraightRailPart(RailType.Outer, 670)], 'src/application/range/oo/hornby/icon/r603.png'));
        this.trackLibrary.addTrack(new StraightPart('R610', 'R610 Short Straight', owner, this, [new StraightRailPart(RailType.Inner, 41.5), new StraightRailPart(RailType.Outer, 41.5)], 'src/application/range/oo/hornby/icon/r610.png'));

        this.trackLibrary.addTrack(new CurvedPart('R605', 'R605 Double Curve - 1st Radius', owner, this, [new CurvedRailPart(RailType.Inner, 371, 45, ooScale.distanceBetweenRails), new CurvedRailPart(RailType.Outer, 371, 45, ooScale.distanceBetweenRails)], 371, 45, 'src/application/range/oo/hornby/icon/r605.png'));
        this.trackLibrary.addTrack(new CurvedPart('R607', 'R607 Double Curve - 2nd Radius', owner, this, [new CurvedRailPart(RailType.Inner, 438, 45, ooScale.distanceBetweenRails), new CurvedRailPart(RailType.Outer, 438, 45, ooScale.distanceBetweenRails)], 438, 45, 'src/application/range/oo/hornby/icon/r607.png'));
        this.trackLibrary.addTrack(new CurvedPart('R609', 'R609 Double Curve - 3rd Radius', owner, this, [new CurvedRailPart(RailType.Inner, 505, 45, ooScale.distanceBetweenRails), new CurvedRailPart(RailType.Outer, 505, 45, ooScale.distanceBetweenRails)], 505, 45, 'src/application/range/oo/hornby/icon/r609.png'));
        this.trackLibrary.addTrack(new CurvedPart('R8262', 'R8262 Double Curve - 4th Radius', owner, this, [new CurvedRailPart(RailType.Inner, 572, 45, ooScale.distanceBetweenRails), new CurvedRailPart(RailType.Outer, 572, 45, ooScale.distanceBetweenRails)], 572, 45, 'src/application/range/oo/hornby/icon/r8262.png'));
        this.trackLibrary.addTrack(new CurvedPart('R604', 'R604 Curve - 1st Radius', owner, this, [new CurvedRailPart(RailType.Inner, 371, 22.5, ooScale.distanceBetweenRails), new CurvedRailPart(RailType.Outer, 371, 22.5, ooScale.distanceBetweenRails)], 371, 22.5, 'src/application/range/oo/hornby/icon/r604.png'));
        this.trackLibrary.addTrack(new CurvedPart('R606', 'R606 Curve - 2nd Radius', owner, this, [new CurvedRailPart(RailType.Inner, 438, 22.5, ooScale.distanceBetweenRails), new CurvedRailPart(RailType.Outer, 438, 22.5, ooScale.distanceBetweenRails)], 438, 22.5, 'src/application/range/oo/hornby/icon/r606.png'));
        this.trackLibrary.addTrack(new CurvedPart('R608', 'R608 Curve - 3rd Radius', owner, this, [new CurvedRailPart(RailType.Inner, 505, 22.5, ooScale.distanceBetweenRails), new CurvedRailPart(RailType.Outer, 505, 22.5, ooScale.distanceBetweenRails)], 505, 22.5, 'src/application/range/oo/hornby/icon/r608.png'));
        this.trackLibrary.addTrack(new CurvedPart('R8261', 'R8261 Curve - 4th Radius', owner, this, [new CurvedRailPart(RailType.Inner, 572, 22.5, ooScale.distanceBetweenRails), new CurvedRailPart(RailType.Outer, 572, 22.5, ooScale.distanceBetweenRails)], 572, 22.5, 'src/application/range/oo/hornby/icon/r8261.png'));
        this.trackLibrary.addTrack(new CurvedPart('R643', 'R643 Half Curve - 2nd Radius', owner, this, [new CurvedRailPart(RailType.Inner, 438, 11.25, ooScale.distanceBetweenRails), new CurvedRailPart(RailType.Outer, 438, 11.25, ooScale.distanceBetweenRails)], 438, 11.25, 'src/application/range/oo/hornby/icon/r643.png'));
        this.trackLibrary.addTrack(new CurvedPart('R628', 'R628 Half Curve (33") Large Radius', owner, this, [new CurvedRailPart(RailType.Inner, 852, 11.25, ooScale.distanceBetweenRails), new CurvedRailPart(RailType.Outer, 852, 11.25, ooScale.distanceBetweenRails)], 852, 11.25, 'src/application/range/oo/hornby/icon/r628.png'));

        this.trackLibrary.addTrack(new FlexiblePart('R621', 'R621 Flexible Track', owner, this, [new StraightRailPart(RailType.Inner, 1000), new StraightRailPart(RailType.Outer, 1000)], 'src/application/range/oo/hornby/icon/r621.png'));
        this.trackLibrary.addTrack(new FlexiblePart('R8090', 'R8090 Flexible Track', owner, this, [new StraightRailPart(RailType.Inner, 1000), new StraightRailPart(RailType.Outer, 1000)], 'src/application/range/oo/hornby/icon/r8090.png'));

        this.trackLibrary.addTrack(new PointPart('R613', 'R613 Right Hand Point', owner, this, [new StraightRailPart(RailType.Inner, 168), new StraightRailPart(RailType.Outer, 168)], 'right', 438, 'src/application/range/oo/hornby/icon/r613.png'));
        this.trackLibrary.addTrack(new PointPart('R614', 'R614 Left Hand Point', owner, this, [new StraightRailPart(RailType.Inner, 168), new StraightRailPart(RailType.Outer, 168)], 'left', 438, 'src/application/range/oo/hornby/icon/r614.png'));
        this.trackLibrary.addTrack(new PointPart('R8072', 'R8072 Right Hand Point', owner, this, [new StraightRailPart(RailType.Inner, 168), new StraightRailPart(RailType.Outer, 168)], 'right', 438, 'src/application/range/oo/hornby/icon/r8072.png'));
        this.trackLibrary.addTrack(new PointPart('R8073', 'R8073 Left Hand Point', owner, this, [new StraightRailPart(RailType.Inner, 168), new StraightRailPart(RailType.Outer, 168)], 'left', 438, 'src/application/range/oo/hornby/icon/r8073.png'));

        this.trackLibrary.addTrack(new CrossoverPart('R615', 'R615 Double Straight Crossover', owner, this, [new StraightRailPart(RailType.Inner, 168), new StraightRailPart(RailType.Outer, 168)], 'right', 'src/application/range/oo/hornby/icon/r615.png'));
        this.trackLibrary.addTrack(new CrossoverPart('R636', 'R636 Level Crossing, Double Track', owner, this, [new StraightRailPart(RailType.Inner, 168), new StraightRailPart(RailType.Outer, 168)], 'left', 'src/application/range/oo/hornby/icon/r636.png'));
    }
}
