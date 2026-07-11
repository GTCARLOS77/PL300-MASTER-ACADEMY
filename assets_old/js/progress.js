/* ==========================================
   PROGRESS
========================================== */

const Progress = {

    complete(module, lesson){

        const data = Storage.load();

        if(!data[module]){

            data[module]={};

        }

        data[module][lesson]=true;

        Storage.save(data);

    },

    completed(module,lesson){

        const data=Storage.load();

        return data[module]?.[lesson]===true;

    }

}