import styles from './project.module.css'

function Project() {
    return(
    <div className="container">
        {/* header */}
        <header className={styles.header}>
            {/* navbar */}
            <nav className={styles.nav}>
                <div className= {styles["navbar-section"]}>
                    <div>
                        <h1 className={styles.navTitel}>sorrel</h1>
                        <span className={styles.navSpan}>hair studio</span>
                    </div>
                    <button type="button" className={styles.navBtn}>book an appointment</button>
                </div>
            </nav>
            {/* end navbar */}



            {/* section one */}
            <div className={styles["section-one"]}>
                <div className={styles.smallSection}>
                    <hr className={styles.hrOne}/>
                    <small className={styles.smallOne}>Hair studio, Chapel Allerton</small>
                </div>
                <h1 className={styles.headerOne}>Colour that <span>survives</span> the regrowth.</h1>
                <p>Cuts that behave between visits. Sorrel is an independent <br /> two-chair hair studio in Chapel Allerton, Leeds.</p>
                <button type="button" className={styles.btnOne}>book an appointment</button>
                <button type="button" className={styles.btnTwo}>services & prices</button>
            </div>
            {/* end section one */}
        </header>
        {/* end header */}

        {/* section two */}
        <section className={styles["section-two"]}>
            {/* left section */}
            <div className={styles["left-section"]}>
                <h1>What we do, and what it costs.</h1>
                <p>Colour work starts with a free 15 minute consultation, so the price you're quoted is the price you pay.</p>
                <hr className="price1" />
                <div className={styles["price"]}>
                    <h2>Cuts</h2>
                    <span>from £34</span>
                </div>
                <hr />

                <div className={styles["price"]}>
                    <h2>Colour</h2>
                    <span>from £38</span>
                </div>
                <hr className="price1" />

                <div className={styles["price"]}>
                    <h2>Styling</h2>
                    <span>from £30</span>
                </div>
                <hr className="price1" />

                <div className={styles["price"]}>
                    <h2>Treatments</h2>
                    <span>from £18</span>
                </div>
                <hr className="price1" />
            </div>
            {/* end left section */}

            {/* right section */}
            <div className={styles["right-section"]}>
                <img className="img1" src="https://sorrel-lite.vercel.app/img/treat.jpg" alt="" />
            </div>
            {/* end right section */}
        </section>
        {/* end section two */}

        {/* section three */}
        <section className={styles["section-three"]}>
            <h1>“Priya took me from box-dye black to a soft brown over three visits, <span>honest at every step</span> about what my hair could take.”</h1>
            <small>Nina W., colour correction client, Google review</small>
        </section>
        {/* end section three */}

        {/* section four */}
        <section className={styles["section-four"]}>
            <p>Recent work from the chairs.</p>
            <div className={styles["all-img"]}>
                <img src="https://sorrel-lite.vercel.app/img/work3.jpg" alt="" />
                <img src="	https://sorrel-lite.vercel.app/img/work6.jpg" alt="" />
                <img src="https://sorrel-lite.vercel.app/img/work8.jpg" alt="" />
                <img src="	https://sorrel-lite.vercel.app/img/work9.jpg" alt="" />
            </div>

            <div className={styles["all-section"]}>
                <div className={styles["left-section"]}>
                    <form action="">
                        <div className={styles["left-section-between"]}>
                            <div className={styles["left-section-bet"]}>
                                <label htmlFor="">your name</label><br />
                                <input type="text" />
                            </div>
                            <div className={styles["right-section-bet"]}>
                                <label htmlFor="">mobile number</label> <br />
                                <input type="text" placeholder="07700 900000"/>
                            </div>
                        </div>

                        <div className={styles["sml"]}>
                            <label htmlFor="">preferred date</label> <br />
                            <input type="date" /> <br />
                            <small>We're closed Sunday and Monday. Thursdays run late, to 8pm.</small> <br />
                        </div>

                        <small>Anything we should know? (optional)</small>
                        <textarea name="" id="" placeholder="Service you'd like, hair length, morning or afternoon"></textarea><br />

                        <button type="submit">request appointment</button>
                    </form>
                </div>

                <div className={styles["right-section"]}>
                    <div className={styles["right-section-one"]}>
                        <h1>Closed</h1>
                        <small>back Tuesday at 9</small>
                    </div>

                    <div className={styles["right-section-two"]}>
                        <h1>Rather talk to a human?</h1>
                        <p>Ring the studio and whoever isn't holding a <br /> hairdryer will answer.</p>
                        <h1 className="num">0113 496 0741</h1>
                    </div>

                    <div className={styles["right-section-three"]}>
                        <h1>Hours</h1>
                        <div className={styles["right-section-three-one"]}>
                            <span>Tuesday & Wednesday</span>
                            <span>9:00 to 18:00</span>
                        </div>
                        <hr />
                        <div className={styles["right-section-three-one"]}>
                            <span>Tuesday</span>
                            <span>9:00 to 20:00</span>
                        </div>
                        <hr />
                        <div className={styles["right-section-three-one"]}>
                            <span>Friday</span>
                            <span>9:00 to 18:00</span>
                        </div>
                        <hr />
                        <div className={styles["right-section-three-one"]}>
                            <span>Saturday</span>
                            <span>8:30 to 16:00</span>
                        </div>
                        <hr />
                        <div className={styles["right-section-three-one"]}>
                            <span>Sunday & Monday <span>today</span></span>
                            <span>Closed</span>
                        </div>
                        <hr />
                    </div>
                </div>
            </div>
            <img className={styles.img2} src="https://sorrel-lite.vercel.app/img/room1.jpg" alt="" />
        </section>
        {/* end section four */}

        {/* footer */}
        <footer>
            <div className={styles["all-section"]}>
                <div className={styles["left-section"]}>
                    <h1>sorrel</h1>
                    <p>An independent hair studio on Stainbeck Lane, <br /> Chapel Allerton. Two chairs, no double-booking, <br /> honest advice since 2019.</p>
                    <p>6 Stainbeck Lane, Leeds LS7 3PG</p>
                    <div className={styles["all-span"]}>
                        <a href=""><span>0113 496 0741</span></a>
                        <a href=""><span>hello@example.com</span></a>
                        <a href=""><span>@sorrelhairstudio on Instagram</span></a>
                    </div>
                </div>

                <div className={styles["right-section"]}>
                    <h5>Hours</h5>
                    <div className={styles["right-section-three-one"]}>
                    <span>Tuesday & Wednesday</span>
                    <span>9:00 to 18:00</span>
                </div>

                <div className={styles["right-section-three-one"]}>
                    <span>Tuesday</span>
                    <span>9:00 to 20:00</span>
                </div>

                <div className={styles["right-section-three-one"]}>
                    <span>Friday</span>
                    <span>9:00 to 18:00</span>
                </div>

                <div className={styles["right-section-three-one"]}>
                    <span>Saturday</span>
                    <span>8:30 to 16:00</span>
                </div>

                <div className={styles["right-section-three-one"]}>
                    <span>Sunday & Monday</span>
                    <span>Closed</span>
                </div>
                </div>
            </div>

            <div className={styles["fot"]}>
                <hr/>
                <div className={styles["fot-end"]}>
                    <span>© Sorrel Hair Studio 2026</span>
                    <span>A fictional salon. Demo theme by <span>Mike Smith Design.</span> Photography is placeholder, replace for production.</span>
                </div> 
            </div> 
        </footer>

        {/* end section five */}
    </div>
    );
}
export default Project;