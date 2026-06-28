import Item from "./Item";

function RenderList(props) {
    return (
        <ul className="list-group">

            {props.items.map(item => <Item key={item} item={item} />)}
        </ul>
    );
}

export default RenderList