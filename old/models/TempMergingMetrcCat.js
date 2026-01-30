import { Schema, model } from 'mongoose';
import mongooseAutopopulate from 'mongoose-autopopulate';
import { UserModel } from './UserModel.js';
import { CategoryModel } from './CategoryModel.js';

const TempMergingMetrcAndDroppzCategorySchema = new Schema(
	{
		metrcCategory: {
			type: String,
			required: [true, 'Metrc category is required.']
		},
		droppzCategory: {
			type: Schema.Types.ObjectId,
			ref: CategoryModel,
			autopopulate: true,
			required: [true, 'Droppz category is required.']
		},
		vendor: {
			type: Schema.Types.ObjectId,
			ref: UserModel,
			autopopulate: { select: ['_id', 'email', 'fullName', 'businessName'] }
		},
		createdBy: {
			type: String,
			default: 'vendor'
		},
		createdAt: {
			type: Date,
			default: Date.now
		},
		updatedAt: {
			type: Date,
			default: Date.now
		}
	},
	{
		timestamps: true
	}
);

TempMergingMetrcAndDroppzCategorySchema.plugin(mongooseAutopopulate);

const TempMergingMetrcAndDroppzCategoryModel = model('TempMergingMetrcAndDroppzCategory', TempMergingMetrcAndDroppzCategorySchema);
export { TempMergingMetrcAndDroppzCategoryModel };
