class Quiz {

    constructor(data){

        this.data = data;

        this.current = 0;

        this.score = 0;

    }

    getQuestion(){

        return this.data[this.current];

    }

}
