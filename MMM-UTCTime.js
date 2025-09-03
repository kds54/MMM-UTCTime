/* Magic Mirror Module: MMM-UTCTime
 * Version: 1.0.0
 * Description: Display UTC time on Magic Mirror
 */

Module.register("MMM-UTCTime", {
    // Default module config
    defaults: {
        timeFormat: 24, // 12 or 24 hour format
        showSeconds: true,
        showDate: true,
        showTimezone: true,
        dateFormat: "dddd, MMMM Do YYYY",
        updateInterval: 1000, // 1 second
        animationSpeed: 0,
        displayTitle: "UTC Time",
        showTitle: true,
    },

    // Required scripts
    getScripts: function() {
        return ["moment.js"];
    },

    // Start the module
    start: function() {
        Log.info("Starting module: " + this.name);
        this.updateTimer = null;
        this.scheduleUpdate();
    },

    // Override dom generator
    getDom: function() {
        const wrapper = document.createElement("div");
        wrapper.className = "utc-time-wrapper";

        // Title
        if (this.config.showTitle) {
            const title = document.createElement("div");
            title.className = "utc-title small dimmed";
            title.innerHTML = this.config.displayTitle;
            wrapper.appendChild(title);

            // Add separator line under title
            const separator = document.createElement("div");
            separator.className = "utc-separator";
            separator.style.height = "1px";
            separator.style.backgroundColor = "rgba(255, 255, 255, 0.3)"; // Dimmed white line
            separator.style.margin = "5px 0";
            separator.style.width = "100%";
            wrapper.appendChild(separator);
        }

        // Get current UTC time
        const now = moment.utc();

        // Time display
        const timeDisplay = document.createElement("div");
        timeDisplay.className = "utc-time";

        const timeString = this.getTimeString(now);
        const time = document.createElement("span");
        time.className = "time medium dimmed";
        time.innerHTML = timeString;
        timeDisplay.appendChild(time);

        // Timezone indicator
        if (this.config.showTimezone) {
            const timezone = document.createElement("span");
            timezone.className = "timezone medium dimmed";
            timezone.innerHTML = " UTC";
            timeDisplay.appendChild(timezone);
        }

        wrapper.appendChild(timeDisplay);

        // Date display
        if (this.config.showDate) {
            const dateDisplay = document.createElement("div");
            dateDisplay.className = "utc-date medium";
            dateDisplay.innerHTML = now.format(this.config.dateFormat);
            wrapper.appendChild(dateDisplay);
        }

        return wrapper;
    },

    // Format time string
    getTimeString: function(moment) {
        let formatString = "";
        
        if (this.config.timeFormat === 12) {
            formatString = this.config.showSeconds ? "h:mm:ss A" : "h:mm A";
        } else {
            formatString = this.config.showSeconds ? "HH:mm:ss" : "HH:mm";
        }
        
        return moment.format(formatString);
    },

    // Schedule next update
    scheduleUpdate: function() {
        clearTimeout(this.updateTimer);
        this.updateTimer = setTimeout(() => {
            this.updateDom(this.config.animationSpeed);
            this.scheduleUpdate();
        }, this.config.updateInterval);
    },

    // Clean up when suspended
    suspend: function() {
        clearTimeout(this.updateTimer);
    },

    // Resume updates
    resume: function() {
        this.scheduleUpdate();
    },

    // Cleanup on stop
    stop: function() {
        clearTimeout(this.updateTimer);
    }
});
