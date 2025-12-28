import {useState, useEffect} from "react";

function WishItem({ wish, onCompletedChange }) {

    const [age, setAge] = useState(0);


    useEffect(() => {
        //executed everytime the prop wish.completed component is rendered
        let ageInterval;

        if (!wish.completed) {
            //if completed we clear the interval and set ae to 0
            setAge(0);
            clearInterval(ageInterval);
        } else {
            //if not completed we create an interval
            ageInterval = setInterval(() => {
                setAge((currentAge) => currentAge + 1);
            }, 1000);
            }

    },[wish.completed]);

    return (
    <li 
            className={`wish-list__item} 
              ${wish.completed && 'wish-list__item--done'}
              ${age >= 5 && age < 10 && 'wish-list__item--warn'}
              ${age >= 10 && 'wish-list__item--aged'}
            `}>

            <input 
              type="checkbox" 
              checked={wish.completed} 
              id={wish.id}
              onChange = { e => onCompletedChange(e.target.checked) }
             />

            <label htmlFor={wish.id}> {wish.text} </label>

          </li>
    )

}

export default WishItem;