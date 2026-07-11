/* ==========================================
   STORAGE
========================================== */

const Storage = {

    key: "pl300-academy",

    load() {

        const data = localStorage.getItem(this.key);

        if (!data) {

            return {};

        }

        return JSON.parse(data);

    },

    save(progress) {

        localStorage.setItem(this.key, JSON.stringify(progress));

    }

};