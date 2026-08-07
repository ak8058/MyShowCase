import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import { Visitor } from "../models/visitorSchema.js";

export const getVisitorCount = catchAsyncErrors(async (req, res, next) => {
  let visitorStats = await Visitor.findOne();
  if (!visitorStats) {
    visitorStats = await Visitor.create({ count: 1014 });
  }
  res.status(200).json({
    success: true,
    count: visitorStats.count,
  });
});

export const incrementVisitorCount = catchAsyncErrors(
  async (req, res, next) => {
    let visitorStats = await Visitor.findOneAndUpdate(
      {},
      { $inc: { count: 1 } },
      { new: true, upsert: true }, 
    );

    res.status(200).json({
      success: true,
      count: visitorStats.count,
    });
  },
);
