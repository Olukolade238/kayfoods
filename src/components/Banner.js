import Button from './Button';

function Banner(props) {
    return ( 
        <section className="banner">
            <div className="banner-content">
                <h1>{props.title}</h1>
                <p>{props.text}</p>

                <div className="banner-buttons">
                    <Button isPrimary={true} />
                    <Button isPrimary={false} />
                </div>
            </div>
        </section>
    );
}

export default Banner;