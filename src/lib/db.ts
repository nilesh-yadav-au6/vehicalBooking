const mongodbUrl = process.env.MONGODB_URL || "";

const cached = global.mongooseConnection || { connection: null, promise: null };

const connectToDatabase = async () => {
    if (cached.connection) {
        return cached.connection;
    }

    if (!cached.promise) {
        cached.promise = import("mongoose").then(async (mongoose) => {
            await mongoose.connect(mongodbUrl);
            return mongoose.connection;
        });
    }

    cached.connection = await cached.promise;
    global.mongooseConnection = cached;

    return cached.connection;
}           

export default connectToDatabase;