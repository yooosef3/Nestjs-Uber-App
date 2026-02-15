import { DataType, Table, Column, Model } from 'sequelize-typescript';

enum TripStatus {
  REQUESTED = 'REQUESTED',
  SEARCHING = 'SEARCHING',
  ACCEPTED = 'ACCEPTED',
  DRIVER_ARRIVED = 'DRIVER_ARRIVED',
  STARTED = 'STARTED',
  FINISHED = 'FINISHED',
  CANCELLED = 'CANCELLED',
}

@Table({
  tableName: 'trip',
  timestamps: true,
  freezeTableName: true,
})
export class Trip extends Model {
  @Column({
    type: DataType.UUID,
    primaryKey: true,
    defaultValue: DataType.UUIDV4,
  })
  declare id: string;

  /* =====================
     Relations
  ===================== */

  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  passengerId: string;

  @Column({
    type: DataType.UUID,
    allowNull: true,
  })
  driverId?: string;

  /* =====================
     Location
  ===================== */

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  originLat: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  originLng: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  destinationLat: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  destinationLng: number;

  /* =====================
     Trip State
  ===================== */

  @Column({
    type: DataType.ENUM(...Object.values(TripStatus)),
    allowNull: false,
    defaultValue: TripStatus.REQUESTED,
  })
  status: TripStatus;

  /* =====================
     Fare - Estimate
  ===================== */

  @Column(DataType.FLOAT)
  declare estimatedDistanceKm?: number;

  @Column(DataType.INTEGER)
  declare estimatedDurationMin?: number;

  @Column(DataType.INTEGER)
  declare priceEstimate?: number;

  /* =====================
     Fare - Final
  ===================== */
  @Column(DataType.FLOAT)
  declare actualDistanceKm?: number;

  @Column(DataType.INTEGER)
  declare actualDurationMin?: number;

  @Column(DataType.INTEGER)
  declare finalFare?: number;

  /* =====================
     Timeline
  ===================== */

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  acceptedAt?: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  startedAt?: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  finishedAt?: Date;
}
