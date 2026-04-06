const recordRoutes = require("./routes/recordRoutes");
const adminRoutes = require("./routes/adminRoutes");
const authRoutes = require("./routes/authRoutes");
app.use(require("./middleware/errorHandler"));
app.use("/api/auth", authRoutes);
app.use("/api/records", recordRoutes);
app.use("/api/admin", adminRoutes);