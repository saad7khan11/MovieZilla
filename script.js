const contentData = [
    { id: 1, title: 'The Dark Knight Rises', type: 'movie', imdbId: 'tt1345836', tmdbId: 49026, year: 2012, rating: '8.4', quality: '4K', desc: 'Batman returns to defend Gotham against the ruthless terrorist Bane.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/hr0L2aueqlP2BYUblTTjmtn0hw4.jpg' },
    { id: 2, title: 'Inception', type: 'movie', imdbId: 'tt1375666', tmdbId: 27205, year: 2010, rating: '8.8', quality: '4K', desc: 'A thief who steals corporate secrets through dream-sharing technology.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/xlaY2zyzMfkhk0HSC5VUwzoZPU1.jpg' },
    { id: 3, title: 'Interstellar', type: 'movie', imdbId: 'tt0816692', tmdbId: 157336, year: 2014, rating: '8.7', quality: '4K', desc: 'Explorers travel through a wormhole in search of a new home for humanity.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg' },
    { id: 4, title: 'Stranger Things', type: 'series', imdbId: 'tt4574334', tmdbId: 66732, year: 2016, rating: '8.7', quality: '4K', desc: 'A small town uncovers a mystery involving secret experiments and supernatural forces.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg' },
    { id: 5, title: 'Money Heist', type: 'series', imdbId: 'tt6468322', tmdbId: 71446, year: 2017, rating: '8.3', quality: '4K', desc: 'A criminal mastermind plans the biggest heist in history.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg' },
    { id: 6, title: 'The Witcher', type: 'series', imdbId: 'tt5180504', tmdbId: 71912, year: 2019, rating: '8.2', quality: '4K', desc: 'Geralt of Rivia struggles to find his place in a world of beasts and men.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/AoGsDM02UVt0npBA8OvpDcZbaMi.jpg' },
    { id: 7, title: 'Avengers: Endgame', type: 'movie', imdbId: 'tt4154796', tmdbId: 299534, year: 2019, rating: '8.4', quality: '4K', desc: 'The Avengers assemble to undo the devastation caused by Thanos.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg' },
    { id: 8, title: 'Squid Game', type: 'series', imdbId: 'tt10919420', tmdbId: 93405, year: 2021, rating: '8.0', quality: '4K', desc: 'Cash-strapped players compete in deadly children\'s games for a massive prize.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/1QdXdRYfktUSONkl1oD5gc6Be0s.jpg' },
    { id: 9, title: 'Joker', type: 'movie', imdbId: 'tt7286456', tmdbId: 475557, year: 2019, rating: '8.4', quality: '4K', desc: 'A troubled comedian embarks on a downward spiral of crime in Gotham.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg' },
    { id: 10, title: 'Breaking Bad', type: 'series', imdbId: 'tt0903747', tmdbId: 1396, year: 2008, rating: '9.5', quality: '4K', desc: 'A chemistry teacher turned meth manufacturer builds a criminal empire.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/3xnWaLQjelJDDF7LT1WBo6f4BRe.jpg' },
    { id: 11, title: 'Tenet', type: 'movie', imdbId: 'tt6723592', tmdbId: 577922, year: 2020, rating: '7.3', quality: '4K', desc: 'A man travels through time to prevent a terrorist attack from the future.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/aCIFMriQh8rvhxpN1IWGgvH0Tlg.jpg' },
    { id: 12, title: 'Dark', type: 'series', imdbId: 'tt5753856', tmdbId: 70523, year: 2017, rating: '8.7', quality: '4K', desc: 'Two missing children expose the secrets of four interconnected families.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/1DLjjvSWMYo17B7wuz6YikB96hH.jpg' },
    { id: 13, title: 'The Shawshank Redemption', type: 'movie', imdbId: 'tt0111161', tmdbId: 278, year: 1994, rating: '9.3', quality: '4K', desc: 'A banker wrongly imprisoned forms a decades-long friendship and plots escape.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg' },
    { id: 14, title: 'Game of Thrones', type: 'series', imdbId: 'tt0944947', tmdbId: 1399, year: 2011, rating: '9.2', quality: '4K', desc: 'Noble families wage war for the Iron Throne while an ancient enemy returns.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg' },
    { id: 15, title: 'The Matrix', type: 'movie', imdbId: 'tt0133093', tmdbId: 603, year: 1999, rating: '8.7', quality: '4K', desc: 'A hacker discovers reality is a simulation and joins a rebellion against machines.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/aOIuZAjPaRIE6CMzbazvcHuHXDc.jpg' },
    { id: 16, title: 'The Boys', type: 'series', imdbId: 'tt1190634', tmdbId: 76479, year: 2019, rating: '8.4', quality: '4K', desc: 'Vigilantes take down corrupt superheroes who abuse their powers.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/in1R2dDc421JxsoRWaIIAqVI2KE.jpg' },
    { id: 17, title: 'Fight Club', type: 'movie', imdbId: 'tt0137523', tmdbId: 550, year: 1999, rating: '8.8', quality: '4K', desc: 'An insomniac and a soap salesman form an underground fight club.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/jSziioSwPVrOy9Yow3XhWIBDjq1.jpg' },
    { id: 18, title: 'Narcos', type: 'series', imdbId: 'tt2707408', tmdbId: 63351, year: 2015, rating: '8.0', quality: '4K', desc: 'The true story of Pablo Escobar and the DEA agents hunting him.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/rTmal9fDbwh5F0waol2hq35U4ah.jpg' },
    { id: 19, title: 'Oppenheimer', type: 'movie', imdbId: 'tt15398776', tmdbId: 872585, year: 2023, rating: '8.4', quality: '4K', desc: 'J. Robert Oppenheimer and the development of the atomic bomb.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg' },
    { id: 20, title: 'Peaky Blinders', type: 'series', imdbId: 'tt2442560', tmdbId: 60574, year: 2013, rating: '8.5', quality: '4K', desc: 'A gangster family builds a criminal empire in 1919 Birmingham.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg' },
    { id: 21, title: 'The Lord of the Rings: Return of the King', type: 'movie', imdbId: 'tt0167260', tmdbId: 122, year: 2003, rating: '8.9', quality: '4K', desc: 'The final battle for Middle-earth begins as Frodo journeys to Mordor.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg' },
    { id: 22, title: 'Wednesday', type: 'series', imdbId: 'tt13443470', tmdbId: 119051, year: 2022, rating: '8.2', quality: '4K', desc: 'Wednesday Addams investigates a murder spree at Nevermore Academy.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/36xXlhEpQqVVPuiZhfoQuaY4OlA.jpg' },
    { id: 23, title: 'Pulp Fiction', type: 'movie', imdbId: 'tt0110912', tmdbId: 680, year: 1994, rating: '8.9', quality: '4K', desc: 'Intertwining tales of violence, redemption, and hitmen in Los Angeles.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/vQWk5YBFWF4bZaofAbv0tShwBvQ.jpg' },
    { id: 24, title: 'Sherlock', type: 'series', imdbId: 'tt1475582', tmdbId: 19885, year: 2010, rating: '9.1', quality: '4K', desc: 'A modern Sherlock Holmes solves complex crimes across London.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/7WTsnHkbA0FaG6R9twfFde0I9hl.jpg' },
    { id: 25, title: 'Spider-Man: No Way Home', type: 'movie', imdbId: 'tt10872600', tmdbId: 634649, year: 2021, rating: '8.3', quality: '4K', desc: 'Spider-Man unleashes chaos across the multiverse after a wish.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg' },
    { id: 26, title: 'House of the Dragon', type: 'series', imdbId: 'tt11198330', tmdbId: 94997, year: 2022, rating: '8.4', quality: '4K', desc: 'The Targaryen civil war that tore Westeros apart.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/7V0Ebks0GgpKvQ7QbLAIdX5dos4.jpg' },
    { id: 27, title: 'Gladiator', type: 'movie', imdbId: 'tt0172495', tmdbId: 98, year: 2000, rating: '8.5', quality: '4K', desc: 'A betrayed Roman general seeks vengeance against a corrupt emperor.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/wN2xWp1eIwCKOD0BHTcErTBv1Uq.jpg' },
    { id: 28, title: 'Alice in Borderland', type: 'series', imdbId: 'tt10795658', tmdbId: 110316, year: 2020, rating: '8.1', quality: '4K', desc: 'Players compete in deadly games in a deserted Tokyo.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/Ac8ruycRXzgcsndTZFK6ouGA0FA.jpg' },
    { id: 29, title: 'Iron Man', type: 'movie', imdbId: 'tt0371746', tmdbId: 1726, year: 2008, rating: '7.7', quality: '4K', desc: 'Billionaire inventor Tony Stark creates a powerful suit of armor to fight evil.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg' },
    { id: 30, title: 'The Incredible Hulk', type: 'movie', imdbId: 'tt0800080', tmdbId: 1724, year: 2008, rating: '6.2', quality: '4K', desc: 'Scientist Bruce Banner becomes the Hulk while evading the military.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/gKzYx79y0AQTL4UAk1cBQJ3nvrm.jpg' },
    { id: 31, title: 'Iron Man 2', type: 'movie', imdbId: 'tt1228705', tmdbId: 10138, year: 2010, rating: '6.9', quality: '4K', desc: 'Tony Stark faces pressure from the government and a powerful new enemy.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/6WBeq4fCfn7AN0o21W9qNcRF2l9.jpg' },
    { id: 32, title: 'Thor', type: 'movie', imdbId: 'tt0800369', tmdbId: 10195, year: 2011, rating: '6.8', quality: '4K', desc: 'The mighty Thor is cast down to Earth to learn what it takes to be a hero.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/prSfAi1xGrhLQNxVSUFh61xQ4Qy.jpg' },
    { id: 33, title: 'Captain America: The First Avenger', type: 'movie', imdbId: 'tt0458339', tmdbId: 1771, year: 2011, rating: '7.0', quality: '4K', desc: 'Steve Rogers transforms into super-soldier Captain America during WWII.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/vSNxAJTlD0r02V9sPYpOjqDZXUK.jpg' },
    { id: 34, title: 'The Avengers', type: 'movie', imdbId: 'tt0848228', tmdbId: 24428, year: 2012, rating: '8.0', quality: '4K', desc: 'Earth\'s mightiest heroes team up to save the world from Loki.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg' },
    { id: 35, title: 'Iron Man 3', type: 'movie', imdbId: 'tt1300854', tmdbId: 68721, year: 2013, rating: '6.9', quality: '4K', desc: 'Tony Stark faces a formidable terrorist called the Mandarin.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/qhPtAc1TKbMPqNvcdXSOn9Bn7hZ.jpg' },
    { id: 36, title: 'Thor: The Dark World', type: 'movie', imdbId: 'tt1981115', tmdbId: 76338, year: 2013, rating: '6.5', quality: '4K', desc: 'Thor battles an ancient race led by the vengeful Malekith.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/wp6OxE4poJ4G7c0U2ZIXasTSMR7.jpg' },
    { id: 37, title: 'Captain America: The Winter Soldier', type: 'movie', imdbId: 'tt1843866', tmdbId: 100402, year: 2014, rating: '7.7', quality: '4K', desc: 'Captain America uncovers a conspiracy within S.H.I.E.L.D.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/tVFRpFw3xTedgPGqxW0AOI8Qhh0.jpg' },
    { id: 38, title: 'Guardians of the Galaxy', type: 'movie', imdbId: 'tt2015381', tmdbId: 118340, year: 2014, rating: '7.9', quality: '4K', desc: 'A ragtag group of intergalactic misfits must save the galaxy.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg' },
    { id: 39, title: 'Avengers: Age of Ultron', type: 'movie', imdbId: 'tt2395427', tmdbId: 99861, year: 2015, rating: '7.3', quality: '4K', desc: 'The Avengers face the rogue A.I. Ultron intent on human extinction.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/4ssDuvEDkSArWEdyBl2X5EHvYKU.jpg' },
    { id: 40, title: 'Ant-Man', type: 'movie', imdbId: 'tt0478970', tmdbId: 102899, year: 2015, rating: '7.1', quality: '4K', desc: 'A master thief uses a shrinking suit to pull off a heist.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/rQRnQfUl3kfp78nCWq8Ks04vnq1.jpg' },
    { id: 41, title: 'Captain America: Civil War', type: 'movie', imdbId: 'tt3498820', tmdbId: 271110, year: 2016, rating: '7.4', quality: '4K', desc: 'The Avengers split into factions over government oversight.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/rAGiXaUfPzY7CDEyNKUofk3Kw2e.jpg' },
    { id: 42, title: 'Doctor Strange', type: 'movie', imdbId: 'tt1211837', tmdbId: 284052, year: 2016, rating: '7.4', quality: '4K', desc: 'A brilliant surgeon becomes a sorcerer to defend the world.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/xf8PbyQcR5ucXErmZNzdKR0s8ya.jpg' },
    { id: 43, title: 'Guardians of the Galaxy Vol. 2', type: 'movie', imdbId: 'tt3896198', tmdbId: 283995, year: 2017, rating: '7.6', quality: '4K', desc: 'The Guardians unravel the mystery of Peter Quill\'s parentage.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/y4MBh0EjBlMuOzv9axM4qJlmhzz.jpg' },
    { id: 44, title: 'Spider-Man: Homecoming', type: 'movie', imdbId: 'tt2250912', tmdbId: 315635, year: 2017, rating: '7.3', quality: '4K', desc: 'Peter Parker balances high school life with being Spider-Man.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/c24sv2weTHPsmDa7jEMN0m2P3RT.jpg' },
    { id: 45, title: 'Thor: Ragnarok', type: 'movie', imdbId: 'tt3501632', tmdbId: 284053, year: 2017, rating: '7.6', quality: '4K', desc: 'Thor races to stop Ragnarok and the destruction of Asgard.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg' },
    { id: 46, title: 'Black Panther', type: 'movie', imdbId: 'tt1825683', tmdbId: 284054, year: 2018, rating: '7.4', quality: '4K', desc: 'King T\'Challa defends Wakanda from threats within and without.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg' },
    { id: 47, title: 'Avengers: Infinity War', type: 'movie', imdbId: 'tt4154756', tmdbId: 299536, year: 2018, rating: '8.2', quality: '4K', desc: 'The Avengers face Thanos in a battle for the fate of the universe.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg' },
    { id: 48, title: 'Ant-Man and the Wasp', type: 'movie', imdbId: 'tt5095030', tmdbId: 363088, year: 2018, rating: '6.9', quality: '4K', desc: 'Scott Lang suits up again to rescue Hope\'s mother from the quantum realm.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/cFQEO687n1K6umXbInzocxcnAQz.jpg' },
    { id: 49, title: 'Captain Marvel', type: 'movie', imdbId: 'tt4154664', tmdbId: 299537, year: 2019, rating: '6.8', quality: '4K', desc: 'Carol Danvers becomes one of the universe\'s most powerful heroes.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/AtsgWhDnHTq68L0lLsUrCnM7TjG.jpg' },
    { id: 50, title: 'Spider-Man: Far From Home', type: 'movie', imdbId: 'tt6320628', tmdbId: 429617, year: 2019, rating: '7.4', quality: '4K', desc: 'Peter Parker goes on a European trip and faces new threats.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/4q2NNj4S5dG2RLF9CpXsej7yXl.jpg' },
    { id: 51, title: 'Black Widow', type: 'movie', imdbId: 'tt3480822', tmdbId: 497698, year: 2021, rating: '7.2', quality: '4K', desc: 'Natasha Romanoff confronts her past as a spy.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/qAZ0pzat24kLdO3o8ejmbLxyOac.jpg' },
    { id: 52, title: 'Shang-Chi and the Legend of the Ten Rings', type: 'movie', imdbId: 'tt9376612', tmdbId: 566525, year: 2021, rating: '7.5', quality: '4K', desc: 'Shang-Chi must confront his past and the Ten Rings organization.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/9f2Q0U3IOsLgrI2HkvldwSABZy5.jpg' },
    { id: 53, title: 'Eternals', type: 'movie', imdbId: 'tt9032400', tmdbId: 524434, year: 2021, rating: '6.8', quality: '4K', desc: 'Ancient aliens reunite to defend Earth from the Deviants.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/lFByFSLV5WDJEv3KabbdAF959F2.jpg' },
    { id: 54, title: 'Doctor Strange in the Multiverse of Madness', type: 'movie', imdbId: 'tt9419884', tmdbId: 453395, year: 2022, rating: '7.2', quality: '4K', desc: 'Doctor Strange traverses alternate realities to confront a new adversary.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/ddJcSKbcp4rKZTmuyWaMhuwcfMz.jpg' },
    { id: 55, title: 'Thor: Love and Thunder', type: 'movie', imdbId: 'tt10648342', tmdbId: 616037, year: 2022, rating: '6.4', quality: '4K', desc: 'Thor enlists help to battle Gorr the God Butcher.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/pIkRyD18kl4FhoCNQuWxWu5cBLM.jpg' },
    { id: 56, title: 'Black Panther: Wakanda Forever', type: 'movie', imdbId: 'tt9114286', tmdbId: 505642, year: 2022, rating: '7.0', quality: '4K', desc: 'Wakanda fights to protect its future after King T\'Challa\'s death.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/sv1xJUazXeYqALzczSZ3O6nkH75.jpg' },
    { id: 57, title: 'Ant-Man and the Wasp: Quantumania', type: 'movie', imdbId: 'tt10954600', tmdbId: 640146, year: 2023, rating: '6.2', quality: '4K', desc: 'Scott and Hope explore the Quantum Realm and face Kang.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/qnqGbB22YJ7dSs4o6M7exTpNxPz.jpg' },
    { id: 58, title: 'Guardians of the Galaxy Vol. 3', type: 'movie', imdbId: 'tt6791350', tmdbId: 447365, year: 2023, rating: '7.9', quality: '4K', desc: 'The Guardians protect one of their own and the universe.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg' },
    { id: 59, title: 'The Marvels', type: 'movie', imdbId: 'tt10676048', tmdbId: 609681, year: 2023, rating: '5.9', quality: '4K', desc: 'Carol Danvers, Kamala Khan and Monica Rambeau team up.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/9GBhzXMFjgcZ3FdR9w3bUMMTps5.jpg' },
    { id: 60, title: 'Deadpool & Wolverine', type: 'movie', imdbId: 'tt6263850', tmdbId: 533535, year: 2024, rating: '7.6', quality: '4K', desc: 'Deadpool teams up with Wolverine to save his homeworld.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg' },
    { id: 61, title: 'Captain America: Brave New World', type: 'movie', imdbId: 'tt14513804', tmdbId: 822119, year: 2025, rating: '6.0', quality: '4K', desc: 'Sam Wilson uncovers a global conspiracy as the new Captain America.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/pzIddUEMWhWzfvLI3TwxUG2wGoi.jpg' },
    { id: 62, title: 'The Dark Knight', type: 'movie', imdbId: 'tt0468569', tmdbId: 155, year: 2008, rating: '8.5', quality: '4K', desc: 'Batman faces the chaos unleashed by the Joker in Gotham.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg' },
    { id: 63, title: 'Batman Begins', type: 'movie', imdbId: 'tt0372784', tmdbId: 272, year: 2005, rating: '7.7', quality: '4K', desc: 'Bruce Wayne trains to become Batman and fights corruption in Gotham.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/sPX89Td70IDDjVr85jdSBb4rWGr.jpg' },
    { id: 64, title: 'Man of Steel', type: 'movie', imdbId: 'tt0770828', tmdbId: 49521, year: 2013, rating: '6.7', quality: '4K', desc: 'Superman embraces his powers to save the world from annihilation.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/8GFtkImmK0K1VaUChR0n9O61CFU.jpg' },
    { id: 65, title: 'Batman v Superman: Dawn of Justice', type: 'movie', imdbId: 'tt2975590', tmdbId: 209112, year: 2016, rating: '6.0', quality: '4K', desc: 'Batman and Superman clash while a new threat emerges.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/5UsK3grJvtQrtzEgqNlDljJW96w.jpg' },
    { id: 66, title: 'Wonder Woman', type: 'movie', imdbId: 'tt0451279', tmdbId: 297762, year: 2017, rating: '7.2', quality: '4K', desc: 'An Amazon princess confronts the forces of evil in World War I.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/v4ncgZjG2Zu8ZW5al1vIZTsSjqX.jpg' },
    { id: 67, title: 'Aquaman', type: 'movie', imdbId: 'tt1477834', tmdbId: 297802, year: 2018, rating: '6.9', quality: '4K', desc: 'Arthur Curry discovers his destiny as king of Atlantis.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/ufl63EFcc5XpByEV2Ecdw6WJZAI.jpg' },
    { id: 68, title: 'Shazam!', type: 'movie', imdbId: 'tt0448115', tmdbId: 287947, year: 2019, rating: '7.0', quality: '4K', desc: 'A boy becomes an adult superhero with a single magic word.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/xnopI5Xtky18MPhK40cZAGAOVeV.jpg' },
    { id: 69, title: 'The Batman', type: 'movie', imdbId: 'tt1877830', tmdbId: 414906, year: 2022, rating: '7.7', quality: '4K', desc: 'Batman uncovers corruption in Gotham while hunting the Riddler.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg' },
    { id: 70, title: 'Logan', type: 'movie', imdbId: 'tt3315342', tmdbId: 263115, year: 2017, rating: '7.8', quality: '4K', desc: 'A weary Logan cares for Professor X and protects a young mutant.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/fnbjcRDYn6YviCcePDnGdyAkYsB.jpg' },
    { id: 71, title: 'Deadpool', type: 'movie', imdbId: 'tt1431045', tmdbId: 293660, year: 2016, rating: '7.6', quality: '4K', desc: 'Wade Wilson becomes the antihero Deadpool and hunts his attacker.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/3E53WEZJqP6aM84D8CckXx4pIHw.jpg' },
    { id: 72, title: 'Deadpool 2', type: 'movie', imdbId: 'tt5463162', tmdbId: 383498, year: 2018, rating: '7.5', quality: '4K', desc: 'Deadpool battles Cable to save a young mutant\'s life.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/to0spRl1CMDvyUbOnbb4fTk3VAd.jpg' },
    { id: 73, title: 'Venom', type: 'movie', imdbId: 'tt1270797', tmdbId: 335983, year: 2018, rating: '6.8', quality: '4K', desc: 'Eddie Brock bonds with an alien symbiote to become Venom.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/2uNW4WbgBXL25BAbXGLnLqX71Sw.jpg' },
    { id: 74, title: 'Spider-Man: Into the Spider-Verse', type: 'movie', imdbId: 'tt4633694', tmdbId: 324857, year: 2018, rating: '8.4', quality: '4K', desc: 'Miles Morales becomes Spider-Man across parallel dimensions.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg' },
    { id: 75, title: 'Spider-Man: Across the Spider-Verse', type: 'movie', imdbId: 'tt9362722', tmdbId: 569094, year: 2023, rating: '8.3', quality: '4K', desc: 'Miles travels the multiverse and meets the Spider Society.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg' },
    { id: 76, title: 'The Godfather', type: 'movie', imdbId: 'tt0068646', tmdbId: 238, year: 1972, rating: '8.7', quality: 'HD', desc: 'The epic story of the Corleone crime family.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' },
    { id: 77, title: 'The Godfather Part II', type: 'movie', imdbId: 'tt0071562', tmdbId: 240, year: 1974, rating: '8.6', quality: 'HD', desc: 'The rise of young Vito and the fall of Michael Corleone.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/hek3koDUyRQk7FIhPXsa6mT2Zc3.jpg' },
    { id: 78, title: 'Forrest Gump', type: 'movie', imdbId: 'tt0109830', tmdbId: 13, year: 1994, rating: '8.5', quality: '4K', desc: 'A simple man accidentally influences major historical events.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/Cw4hIUIAmSYfK9QfaUW5igp9La.jpg' },
    { id: 79, title: 'GoodFellas', type: 'movie', imdbId: 'tt0099685', tmdbId: 769, year: 1990, rating: '8.5', quality: 'HD', desc: 'The true story of Henry Hill\'s rise and fall in the mafia.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/9OkCLM73MIU2CrKZbqiT8Ln1wY2.jpg' },
    { id: 80, title: 'Saving Private Ryan', type: 'movie', imdbId: 'tt0120815', tmdbId: 857, year: 1998, rating: '8.2', quality: '4K', desc: 'A WWII squad risks everything to bring a soldier home.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/uqx37cS8cpHg8U35f9U5IBlrCV3.jpg' },
    { id: 81, title: 'The Prestige', type: 'movie', imdbId: 'tt0482571', tmdbId: 1124, year: 2006, rating: '8.2', quality: 'HD', desc: 'Two rival magicians engage in a dangerous battle of obsession.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/Ag2B2KHKQPukjH7WutmgnnSNurZ.jpg' },
    { id: 82, title: 'Django Unchained', type: 'movie', imdbId: 'tt1853728', tmdbId: 68718, year: 2012, rating: '8.2', quality: '4K', desc: 'A freed slave hunts his wife with the help of a bounty hunter.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/7oWY8VDWW7thTzWh3OKYRkWUlD5.jpg' },
    { id: 83, title: 'Parasite', type: 'movie', imdbId: 'tt6751668', tmdbId: 496243, year: 2019, rating: '8.5', quality: '4K', desc: 'A poor family infiltrates the lives of the ultra-wealthy.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg' },
    { id: 84, title: 'Everything Everywhere All at Once', type: 'movie', imdbId: 'tt6710474', tmdbId: 545611, year: 2022, rating: '7.7', quality: '4K', desc: 'A woman connects with alternate universe versions of herself.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/u68AjlvlutfEIcpmbYpKcdi09ut.jpg' },
    { id: 85, title: 'Dune', type: 'movie', imdbId: 'tt1160419', tmdbId: 438631, year: 2021, rating: '7.8', quality: '4K', desc: 'Paul Atreides journeys to the dangerous desert planet Arrakis.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/gDzOcq0pfeCeqMBwKIJlSmQpjkZ.jpg' },
    { id: 86, title: 'Dune: Part Two', type: 'movie', imdbId: 'tt15239678', tmdbId: 693134, year: 2024, rating: '8.1', quality: '4K', desc: 'Paul Atreides unites with the Fremen to seek revenge.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg' },
    { id: 87, title: 'Top Gun: Maverick', type: 'movie', imdbId: 'tt1745960', tmdbId: 361743, year: 2022, rating: '8.2', quality: '4K', desc: 'Maverick returns to train a new generation of TOP GUN pilots.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/n0YuM4f5lvGAP6MAW2kBIzugXnc.jpg' },
    { id: 88, title: 'John Wick', type: 'movie', imdbId: 'tt2911666', tmdbId: 245891, year: 2014, rating: '7.5', quality: '4K', desc: 'An ex-hitman returns to track down those who wronged him.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/wXqWR7dHncNRbxoEGybEy7QTe9h.jpg' },
    { id: 89, title: 'John Wick: Chapter 4', type: 'movie', imdbId: 'tt10366206', tmdbId: 603692, year: 2023, rating: '7.7', quality: '4K', desc: 'John Wick finds a path to defeating the High Table.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg' },
    { id: 90, title: 'Mad Max: Fury Road', type: 'movie', imdbId: 'tt1392190', tmdbId: 76341, year: 2015, rating: '7.6', quality: '4K', desc: 'Two rebels fight to restore order in a post-apocalyptic wasteland.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg' },
    { id: 91, title: 'Whiplash', type: 'movie', imdbId: 'tt2582802', tmdbId: 244786, year: 2014, rating: '8.4', quality: 'HD', desc: 'A drummer pursues perfection under a ruthless instructor.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg' },
    { id: 92, title: 'La La Land', type: 'movie', imdbId: 'tt3783958', tmdbId: 313369, year: 2016, rating: '7.9', quality: '4K', desc: 'An aspiring actress and a jazz musician chase their dreams in LA.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg' },
    { id: 93, title: 'Chernobyl', type: 'series', imdbId: 'tt7366338', tmdbId: 87108, year: 2019, rating: '8.7', quality: '4K', desc: 'The true story of the catastrophic nuclear accident.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg' },
    { id: 94, title: 'The Mandalorian', type: 'series', imdbId: 'tt8111088', tmdbId: 82856, year: 2019, rating: '8.4', quality: '4K', desc: 'A lone bounty hunter travels through the outer reaches of the galaxy.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg' },
    { id: 95, title: 'The Last of Us', type: 'series', imdbId: 'tt3581920', tmdbId: 100088, year: 2023, rating: '8.4', quality: '4K', desc: 'Joel smuggles Ellie across a post-apocalyptic United States.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/dmo6TYuuJgaYinXBPjrgG9mB5od.jpg' },
    { id: 96, title: 'Succession', type: 'series', imdbId: 'tt7660850', tmdbId: 76331, year: 2018, rating: '8.3', quality: '4K', desc: 'The Roy family battles for control of their media empire.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/z0XiwdrCQ9yVIr4O0pxzaAYRxdW.jpg' },
    { id: 97, title: 'Better Call Saul', type: 'series', imdbId: 'tt3032476', tmdbId: 60059, year: 2015, rating: '8.7', quality: '4K', desc: 'Jimmy McGill transforms into the criminal lawyer Saul Goodman.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/zjg4jpK1Wp2kiRvtt5ND0kznako.jpg' },
    { id: 98, title: 'Band of Brothers', type: 'series', imdbId: 'tt0185906', tmdbId: 4613, year: 2001, rating: '8.6', quality: 'HD', desc: 'Easy Company\'s journey through WWII from training to victory.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/pGzV187ogXzgJrvPRy2YPi29ofH.jpg' },
    { id: 99, title: 'The Crown', type: 'series', imdbId: 'tt4786824', tmdbId: 65494, year: 2016, rating: '8.2', quality: '4K', desc: 'The inside story of Queen Elizabeth II\'s reign.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg' },
    { id: 100, title: 'Fargo', type: 'series', imdbId: 'tt2802850', tmdbId: 60622, year: 2014, rating: '8.3', quality: '4K', desc: 'An anthology series of crime stories set in Minnesota.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/a3VW6khsyUVKrG0GBCWFG3NzWPX.jpg' },
    { id: 101, title: 'The Departed', type: 'movie', imdbId: 'tt0407887', tmdbId: 1422, year: 2006, rating: '8.2', quality: 'HD', desc: 'An undercover cop and a mole in the police try to identify each other.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/nT97ifVT2J1yMQmeq20Qblg61T.jpg' },
    { id: 102, title: 'The Silence of the Lambs', type: 'movie', imdbId: 'tt0102926', tmdbId: 274, year: 1991, rating: '8.6', quality: 'HD', desc: 'An FBI trainee seeks help from a cannibalistic serial killer.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg' },
    { id: 103, title: 'Schindlers List', type: 'movie', imdbId: 'tt0108052', tmdbId: 424, year: 1993, rating: '8.8', quality: 'HD', desc: 'A German businessman saves Jewish lives during the Holocaust.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg' },
    { id: 106, title: 'Good Will Hunting', type: 'movie', imdbId: 'tt0119217', tmdbId: 489, year: 1997, rating: '8.3', quality: 'HD', desc: 'A janitor with a gift for math is mentored by a therapist.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/z2FnLKpFi1HPO7BEJxdkv6hpJSU.jpg' },
    { id: 107, title: 'Se7en', type: 'movie', imdbId: 'tt0114369', tmdbId: 807, year: 1995, rating: '8.2', quality: '4K', desc: 'Two detectives hunt a serial killer using the seven deadly sins.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/6yoghtyTpznpBik8EngEmJskVUO.jpg' },
    { id: 108, title: 'The Lion King', type: 'movie', imdbId: 'tt0110357', tmdbId: 8587, year: 1994, rating: '8.5', quality: '4K', desc: 'A young lion prince flees his kingdom after his fathers murder.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg' },
    { id: 109, title: 'Titanic', type: 'movie', imdbId: 'tt0120338', tmdbId: 597, year: 1997, rating: '7.9', quality: '4K', desc: 'A romance blossoms aboard the doomed RMS Titanic.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg' },
    { id: 110, title: 'The Social Network', type: 'movie', imdbId: 'tt1285016', tmdbId: 37799, year: 2010, rating: '7.8', quality: '4K', desc: 'The story of Facebooks founding and the lawsuits that followed.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/n0ybibhJtQ5icDqTp8eRytcIHJx.jpg' },
    { id: 111, title: 'The Wolf of Wall Street', type: 'movie', imdbId: 'tt0993846', tmdbId: 106646, year: 2013, rating: '7.9', quality: '4K', desc: 'A stockbrokers rise and fall fueled by greed and excess.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/34m2tygAYBGqA9MXKhRDtzYd4MR.jpg' },
    { id: 118, title: 'Barbie', type: 'movie', imdbId: 'tt1517268', tmdbId: 346698, year: 2023, rating: '7.5', quality: '4K', desc: 'Barbie and Ken discover the joys and perils of the real world.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg' },
    { id: 125, title: 'John Wick: Chapter 2', type: 'movie', imdbId: 'tt4425200', tmdbId: 324552, year: 2017, rating: '7.4', quality: '4K', desc: 'John Wick faces a bounty on his head and must fight for survival.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/hXWBc0ioZP3cN4zCu6SN3YHXZVO.jpg' },
    { id: 128, title: 'Star Wars: A New Hope', type: 'movie', imdbId: 'tt0076759', tmdbId: 11, year: 1977, rating: '8.6', quality: '4K', desc: 'Luke Skywalker joins the Rebel Alliance to defeat the Empire.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg' },
    { id: 129, title: 'Star Wars: The Empire Strikes Back', type: 'movie', imdbId: 'tt0080684', tmdbId: 1891, year: 1980, rating: '8.7', quality: '4K', desc: 'The Rebels face Darth Vader in a battle for the galaxy.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/7BuH8itoSrLExs2YZSsM01Qk2no.jpg' },
    { id: 130, title: 'Blade Runner 2049', type: 'movie', imdbId: 'tt1856101', tmdbId: 335984, year: 2017, rating: '8.0', quality: '4K', desc: 'A young blade runner uncovers a secret that threatens society.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg' },
    { id: 131, title: 'Arrival', type: 'movie', imdbId: 'tt2543164', tmdbId: 329865, year: 2016, rating: '7.7', quality: '4K', desc: 'A linguist races to communicate with alien visitors.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg' },
    { id: 132, title: 'The Grand Budapest Hotel', type: 'movie', imdbId: 'tt2278388', tmdbId: 120467, year: 2014, rating: '8.0', quality: '4K', desc: 'A hotel concierge is framed for murder in a whimsical adventure.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg' },
    { id: 170, title: 'The Shining', type: 'movie', imdbId: 'tt0081505', tmdbId: 694, year: 1980, rating: '8.0', quality: '4K', desc: 'A family heads to an isolated hotel where a dark presence lurks.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/uAR0AWqhQL1hQa69UDEbb2rE5Wx.jpg' },
    { id: 171, title: 'Back to the Future', type: 'movie', imdbId: 'tt0088763', tmdbId: 105, year: 1985, rating: '8.4', quality: '4K', desc: 'A teen travels back in time with a DeLorean time machine.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/vN5B5WgYscRGcQpVhHl6p9DDTP0.jpg' },
    { id: 172, title: 'Jurassic Park', type: 'movie', imdbId: 'tt0107290', tmdbId: 329, year: 1993, rating: '8.2', quality: '4K', desc: 'Dinosaurs are cloned and run wild in a theme park.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/fjTU1Bgh3KJu4aatZil3sofR2zC.jpg' },
    { id: 173, title: 'Terminator 2: Judgment Day', type: 'movie', imdbId: 'tt0103064', tmdbId: 280, year: 1991, rating: '8.4', quality: '4K', desc: 'A cyborg protects a young John Connor from a deadly new Terminator.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/jFTVD4XoWQTcg7wdyJKa8PEds5q.jpg' },
    { id: 174, title: 'Alien', type: 'movie', imdbId: 'tt0078748', tmdbId: 348, year: 1979, rating: '8.1', quality: '4K', desc: 'The crew of a spaceship encounters a deadly alien creature.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg' },
    { id: 175, title: 'Aliens', type: 'movie', imdbId: 'tt0090605', tmdbId: 679, year: 1986, rating: '8.2', quality: '4K', desc: 'Ripley returns to fight an Alien hive with a marine squad.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/r1x5JGpyqZU8PYhbs4UcrO1Xb6x.jpg' },
    { id: 176, title: 'Predator', type: 'movie', imdbId: 'tt0093773', tmdbId: 106, year: 1987, rating: '7.6', quality: '4K', desc: 'A team of commandos is hunted by an extraterrestrial warrior.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/k3mW4qfJo6SKqe6laRyNGnbB9n5.jpg' },
    { id: 177, title: 'Die Hard', type: 'movie', imdbId: 'tt0095016', tmdbId: 562, year: 1988, rating: '8.2', quality: '4K', desc: 'A cop takes on terrorists in a Los Angeles skyscraper.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/7Bjd8kfmDSOzpmhySpEhkUyK2oH.jpg' },
    { id: 178, title: 'Braveheart', type: 'movie', imdbId: 'tt0112573', tmdbId: 197, year: 1995, rating: '8.1', quality: 'HD', desc: 'Scottish warrior William Wallace leads a rebellion against England.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/or1gBugydmjToAEq7OZY0owwFk.jpg' },
    { id: 179, title: 'Casablanca', type: 'movie', imdbId: 'tt0034583', tmdbId: 289, year: 1942, rating: '8.5', quality: 'HD', desc: 'A cynical American helps a former lover escape Casablanca.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/lGCEKlJo2CnWydQj7aamY7s1S7Q.jpg' },
    { id: 180, title: 'Psycho', type: 'movie', imdbId: 'tt0054215', tmdbId: 539, year: 1960, rating: '8.5', quality: 'HD', desc: 'A woman on the run checks into a motel with a dark secret.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/yz4QVqPx3h1hD1DfqqQkCq3rmxW.jpg' },
    { id: 181, title: 'Crash Landing on You', type: 'series', imdbId: 'tt10850932', tmdbId: 94796, year: 2019, rating: '8.7', quality: '4K', desc: 'A South Korean heiress accidentally paraglides into North Korea and meets a captain.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/fgBNLPr6mC8pxuR79ENAJY4nBmj.jpg' },
{ id: 182, title: 'Goblin', type: 'series', imdbId: 'tt5994364', tmdbId: 67915, year: 2016, rating: '8.6', quality: '4K', desc: 'A goblin seeks a bride to break his centuries-old curse.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/sPkxHNw5BFvuCFGWw825TS7n6X3.jpg' },
    { id: 183, title: 'Itaweon Class', type: 'series', imdbId: 'tt11239552', tmdbId: 96162, year: 2020, rating: '8.2', quality: '4K', desc: 'An ex-con and his team open a bar in Itaweon seeking revenge.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/qg7q0piY0fTt2enlIRHwKKRwNjS.jpg' },
    { id: 184, title: 'Kingdom', type: 'series', imdbId: 'tt6611916', tmdbId: 70593, year: 2019, rating: '8.3', quality: '4K', desc: 'A crown prince investigates a mysterious plague during Joseon era.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/AsICtiVtz4icMQQRwDvOzfaTzjK.jpg' },
    { id: 185, title: 'The Glory', type: 'series', imdbId: 'tt21344706', tmdbId: 136283, year: 2022, rating: '8.2', quality: '4K', desc: 'A woman spends decades plotting revenge against her childhood bullies.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/uUM4LVlPgIrww07OoEKrGWlS1Ej.jpg' },
    { id: 186, title: 'Vincenzo', type: 'series', imdbId: 'tt13433812', tmdbId: 117376, year: 2021, rating: '8.4', quality: '4K', desc: 'An Italian mafia lawyer fights corruption in South Korea.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/qbkSS1cTjT4DzIwD44bdhTuYgdT.jpg' },
    { id: 187, title: 'Extraordinary Attorney Woo', type: 'series', imdbId: 'tt20869502', tmdbId: 197067, year: 2022, rating: '8.6', quality: '4K', desc: 'A brilliant autistic attorney navigates law and life in Seoul.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/zuNOQVI4rEaqwknrfQUVKtlKE2C.jpg' },
    { id: 188, title: 'All of Us Are Dead', type: 'series', imdbId: 'tt14169960', tmdbId: 99966, year: 2022, rating: '7.7', quality: '4K', desc: 'Students trapped in a high school fight for survival during a zombie outbreak.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/pTEFqAjLd5YTsMD6NSUxV6Dq7A6.jpg' },
    { id: 189, title: 'Descendants of the Sun', type: 'series', imdbId: 'tt4925000', tmdbId: 65143, year: 2016, rating: '8.3', quality: '4K', desc: 'A soldier and a doctor fall in love amid war and disaster.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/xxGomfml0x9iyPBS4StBjbRRu65.jpg' },
    { id: 190, title: 'My Mister', type: 'series', imdbId: 'tt7923710', tmdbId: 76662, year: 2018, rating: '8.7', quality: '4K', desc: 'A man in his 40s and a woman in her 20s heal each others wounds.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/o5cBRMF6syh4yUBgZ2Ust8LvcxA.jpg' },
    { id: 191, title: 'Reply 1988', type: 'series', imdbId: 'tt5182866', tmdbId: 64010, year: 2015, rating: '8.8', quality: '4K', desc: 'Five childhood friends and their families navigate life in 1988 Seoul.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/i3xQJlQRff4k5IMEY55l4iKaKl3.jpg' },
    { id: 192, title: 'Business Proposal', type: 'series', imdbId: 'tt14819828', tmdbId: 154825, year: 2022, rating: '8.1', quality: '4K', desc: 'A woman goes on a blind date in place of a friend and meets her CEO.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/iLh7L8ZuvgdxFaM9sImyv2iKYLe.jpg' },
    { id: 193, title: 'Alchemy of Souls', type: 'series', imdbId: 'tt20859920', tmdbId: 135157, year: 2022, rating: '8.4', quality: '4K', desc: 'A powerful sorceress trapped in a weak body meets a nobleman.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/gvOZN1NlAoL8iz9ghpES1zWA3w3.jpg' },
    { id: 194, title: 'Twenty Five Twenty One', type: 'series', imdbId: 'tt17513352', tmdbId: 129888, year: 2022, rating: '8.3', quality: '4K', desc: 'A fencer and a reporter chase their dreams during financial crisis.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/yCQFnmYhYf7XALMka2EoBRAFmPO.jpg' },
    { id: 195, title: 'Hometown Cha-Cha-Cha', type: 'series', imdbId: 'tt14518756', tmdbId: 128883, year: 2021, rating: '8.3', quality: '4K', desc: 'A dentist moves to a seaside village and meets a jack-of-all-trades.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/en6lrlJ1DhyvkeZEqrk3R6EJz1p.jpg' },
    { id: 196, title: 'Mr. Sunshine', type: 'series', imdbId: 'tt7094780', tmdbId: 75820, year: 2018, rating: '8.7', quality: '4K', desc: 'A Korean-born US marine returns to Joseon during foreign occupation.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/p7ljjykSsiyWstGVAwIkbdfPzRV.jpg' },
    { id: 197, title: 'Hotel del Luna', type: 'series', imdbId: 'tt10220588', tmdbId: 90447, year: 2019, rating: '8.2', quality: '4K', desc: 'A hotel manager runs a mystical hotel for ghosts in Seoul.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/8bizZsXoAsOTbhyFKfBogC8mgG2.jpg' },
    { id: 198, title: 'Signal', type: 'series', imdbId: 'tt5332206', tmdbId: 64840, year: 2016, rating: '8.6', quality: '4K', desc: 'A walkie-talkie connects a detective from the past and a profiler in the present.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/uIskxIo84jexPhnrzm1TpsUCI9w.jpg' },
    { id: 199, title: 'Our Beloved Summer', type: 'series', imdbId: 'tt15026724', tmdbId: 135897, year: 2021, rating: '8.1', quality: '4K', desc: 'Exes reunite years after their high school documentary went viral.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/bA15g6OLmhQ2HkURRaCztA2jwqI.jpg' },
    { id: 200, title: 'Don\'t Look Up', type: 'movie', imdbId: 'tt11286314', tmdbId: 646380, year: 2021, rating: '7.2', quality: '4K', desc: 'Two astronomers try to warn humanity about an approaching comet.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/th4E1yqsE8DGpAseLiUrI60Hf8V.jpg' },
    { id: 201, title: 'Bird Box', type: 'movie', imdbId: 'tt2737304', tmdbId: 405774, year: 2018, rating: '6.6', quality: '4K', desc: 'A woman must blindfold herself to survive entities that drive people to suicide.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/rGfGfgL2pEPCfhIvqHXieXFn7gp.jpg' },
    { id: 202, title: 'Red Notice', type: 'movie', imdbId: 'tt7991608', tmdbId: 512195, year: 2021, rating: '6.3', quality: '4K', desc: 'An FBI agent chases two criminals in a global art heist.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/lAXONuqg41NwUMuzMiFvicDET9Y.jpg' },
    { id: 203, title: 'The Gray Man', type: 'movie', imdbId: 'tt1649418', tmdbId: 725201, year: 2022, rating: '6.5', quality: '4K', desc: 'A CIA agent uncovers dark agency secrets and becomes a target.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/8cXbitsS6dWQ5gfMTZdorpAAzEH.jpg' },
    { id: 204, title: 'Glass Onion', type: 'movie', imdbId: 'tt11564570', tmdbId: 661374, year: 2022, rating: '7.3', quality: '4K', desc: 'Detective Benoit Blanc solves a murder on a Greek island billionaire retreat.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/vDGr1YdrlfbU9wxTOdpf3zChmv9.jpg' },
    { id: 205, title: 'Extraction', type: 'movie', imdbId: 'tt8936646', tmdbId: 545609, year: 2020, rating: '7.0', quality: '4K', desc: 'A black-market mercenary embarks on a mission to rescue a drug lord\'s son.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/nygOUcBKPHFTbxsYRFZVePqgPK6.jpg' },
    { id: 206, title: 'The Old Guard', type: 'movie', imdbId: 'tt7556122', tmdbId: 547016, year: 2020, rating: '6.6', quality: '4K', desc: 'A group of immortal mercenaries must protect their secret.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/cjr4NWURcVN3gW5FlHeabgBHLrY.jpg' },
    { id: 207, title: 'The Adam Project', type: 'movie', imdbId: 'tt2463208', tmdbId: 696806, year: 2022, rating: '6.7', quality: '4K', desc: 'A time-traveling pilot teams up with his younger self to save the future.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/wFjboE0aFZNbVOF05fzrka9Fqyx.jpg' },
    { id: 208, title: 'Leave the World Behind', type: 'movie', imdbId: 'tt12747748', tmdbId: 726209, year: 2023, rating: '6.5', quality: '4K', desc: 'A family vacation turns into a nightmare when technology collapses.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/29rhl1xopxA7JlGVVsf1UHfYPvN.jpg' },
    { id: 209, title: 'Rebel Moon', type: 'movie', imdbId: 'tt14998742', tmdbId: 848326, year: 2023, rating: '5.6', quality: '4K', desc: 'A warrior leads a rebellion against a tyrannical regent.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/ui4DrH1cKk2vkHshcUcGt2lKxCm.jpg' },
    { id: 210, title: 'Damsel', type: 'movie', imdbId: 'tt13452446', tmdbId: 763215, year: 2024, rating: '6.2', quality: '4K', desc: 'A young woman fights for survival after being sacrificed to a dragon.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/AgHbB9DCE9aE57zkHjSmseszh6e.jpg' },
    { id: 211, title: 'Atlas', type: 'movie', imdbId: 'tt14850236', tmdbId: 614933, year: 2024, rating: '5.6', quality: '4K', desc: 'A data analyst battles an AI terrorist with whom she shares a dark past.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/bcM2Tl5HlsvPBnL8DKP9Ie6vU4r.jpg' },
    { id: 212, title: 'Lift', type: 'movie', imdbId: 'tt14371846', tmdbId: 955916, year: 2024, rating: '5.8', quality: '4K', desc: 'A master thief and his crew hijack a plane mid-flight.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/h7wJI6mctrDJ9wMbFfgrBUTn1LT.jpg' },
    { id: 213, title: 'Unfrosted', type: 'movie', imdbId: 'tt27692628', tmdbId: 844185, year: 2024, rating: '5.6', quality: '4K', desc: 'The epic story of the invention of Pop-Tarts breakfast pastries.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/zxcpbkiyv81u1frI7b0f6qaYufE.jpg' },
    { id: 214, title: 'The Mother', type: 'movie', imdbId: 'tt6968614', tmdbId: 552688, year: 2023, rating: '6.2', quality: '4K', desc: 'A former assassin comes out of hiding to protect her daughter.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/vnRthEZz16Q9VWcP5homkHxyHoy.jpg' },
    { id: 215, title: 'Heart of Stone', type: 'movie', imdbId: 'tt13603966', tmdbId: 724209, year: 2023, rating: '6.0', quality: '4K', desc: 'A spy races against time to stop a hacker from stealing a dangerous weapon.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/vB8o2p4ETnrfiWEgVxHmHWP9yRl.jpg' },
    { id: 216, title: 'Luther: The Fallen Sun', type: 'movie', imdbId: 'tt15679400', tmdbId: 631842, year: 2023, rating: '6.4', quality: '4K', desc: 'Detective John Luther breaks out of prison to hunt a serial killer.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/xsW7M4b4gawgFKCzcXHL2MSeswj.jpg' },
    { id: 217, title: 'The Kitchen', type: 'movie', imdbId: 'tt15727690', tmdbId: 956262, year: 2023, rating: '5.6', quality: '4K', desc: 'A dystopian London community fights for survival in a housing project.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/tV0hK1BiqYrYlehChv4WJXIWgmZ.jpg' },
    { id: 218, title: 'Spiderhead', type: 'movie', imdbId: 'tt11245972', tmdbId: 646385, year: 2022, rating: '5.7', quality: '4K', desc: 'Inmates at a high-tech prison volunteer for drug experiments.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/7COPO5B9AOKIB4sEkvNu0wfve3c.jpg' },
    { id: 219, title: 'The Pale Blue Eye', type: 'movie', imdbId: 'tt14138650', tmdbId: 800815, year: 2022, rating: '6.9', quality: '4K', desc: 'A retired detective investigates murders at West Point with Edgar Allan Poe.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/9xkGlFRqrN8btTLU0KQvOfn2PHr.jpg' },
    { id: 220, title: 'Train to Busan', type: 'movie', imdbId: 'tt5700672', tmdbId: 396535, year: 2016, rating: '7.6', quality: '4K', desc: 'Passengers on a high-speed train fight for survival during a sudden zombie outbreak.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/vNVFt6dtcqnI7hqa6LFBUibuFiw.jpg' },
    { id: 221, title: 'Peninsula', type: 'movie', imdbId: 'tt8850222', tmdbId: 581392, year: 2020, rating: '5.8', quality: '4K', desc: 'Survivors of the zombie apocalypse return to the quarantined Korean peninsula for a dangerous mission.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/eeqvAzCccAZOhU3RfbvHB3s44S6.jpg' },
    { id: 222, title: 'World War Z', type: 'movie', imdbId: 'tt0816711', tmdbId: 72190, year: 2013, rating: '7.0', quality: '4K', desc: 'A UN employee races against time to stop a global zombie pandemic from wiping out humanity.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/aCnVdvExw6UWSeQfr0tUH3jr4qG.jpg' },
    { id: 223, title: '28 Days Later', type: 'movie', imdbId: 'tt0289043', tmdbId: 170, year: 2002, rating: '7.6', quality: 'HD', desc: 'A bike courier awakens from a coma to find London overrun by infected rage-filled creatures.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/sQckQRt17VaWbo39GIu0TMOiszq.jpg' },
    { id: 224, title: '28 Weeks Later', type: 'movie', imdbId: 'tt0463854', tmdbId: 1562, year: 2007, rating: '7.0', quality: '4K', desc: 'The US military attempts to rebuild society after the rage virus outbreak goes horribly wrong.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/oix0aNv1lvW3nUGspUyvSIBlpbs.jpg' },
    { id: 225, title: 'Dawn of the Dead', type: 'movie', imdbId: 'tt0363547', tmdbId: 924, year: 2004, rating: '7.3', quality: '4K', desc: 'Survivors barricade themselves inside a shopping mall during a relentless zombie apocalypse.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/ttquyxStEEctzghtA2f4PUGprDr.jpg' },
    { id: 226, title: 'Zombieland', type: 'movie', imdbId: 'tt1156398', tmdbId: 19908, year: 2009, rating: '7.5', quality: '4K', desc: 'A group of quirky survivors travels across zombie-infested America following a set of survival rules.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/dUkAmAyPVqubSBNRjRqCgHggZcK.jpg' },
    { id: 227, title: 'Zombieland: Double Tap', type: 'movie', imdbId: 'tt1560220', tmdbId: 338967, year: 2019, rating: '6.7', quality: '4K', desc: 'The zombie-killing crew returns to face evolved zombies and new allies on the road.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/dtRbVsUb5O12WWO54SRpiMtHKC0.jpg' },
    { id: 228, title: 'Resident Evil', type: 'movie', imdbId: 'tt0120804', tmdbId: 1577, year: 2002, rating: '6.7', quality: '4K', desc: 'A special ops team battles the Umbrella Corporation\'s zombie outbreak in a secret underground facility.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/way9dOm4dM2sm9UMcu2PEXMTX0q.jpg' },
    { id: 229, title: 'I Am Legend', type: 'movie', imdbId: 'tt0480249', tmdbId: 6479, year: 2007, rating: '7.2', quality: '4K', desc: 'A military scientist struggles to survive alone in a post-apocalyptic New York City overrun by mutants.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/iPDkaSdKk2jRLTM65UOEoKtsIZ8.jpg' },
    { id: 230, title: 'The Girl with All the Gifts', type: 'movie', imdbId: 'tt4547056', tmdbId: 375366, year: 2016, rating: '6.6', quality: '4K', desc: 'A gifted little girl holds the key to humanity\'s survival in a fungal zombie apocalypse.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/vdCD8z55a4RNmHQDPIpuMFqoY2B.jpg' },
    { id: 231, title: '#Alive', type: 'movie', imdbId: 'tt10620868', tmdbId: 714888, year: 2020, rating: '6.2', quality: '4K', desc: 'A gamer trapped in his apartment fights to survive during a sudden zombie outbreak in the city.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/nmh7vD2eDVRqFJoCpEzVcfGcPPf.jpg' },
    { id: 232, title: 'Army of the Dead', type: 'movie', imdbId: 'tt0993840', tmdbId: 503736, year: 2021, rating: '5.8', quality: '4K', desc: 'A group of mercenaries plans a daring heist in zombie-infested Las Vegas.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/gCIsRxzcxvmuLYeAvWgoOuSxszF.jpg' },
    { id: 233, title: 'Overlord', type: 'movie', imdbId: 'tt4530422', tmdbId: 438799, year: 2018, rating: '6.6', quality: '4K', desc: 'American paratroopers land in Nazi-occupied France on D-Day and discover horrific zombie experiments.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/uQl9R1HmhFn5kZnECtYoN2x6IIx.jpg' },
    { id: 234, title: 'The Walking Dead', type: 'series', imdbId: 'tt1520211', tmdbId: 1402, year: 2010, rating: '8.1', quality: '4K', desc: 'Survivors navigate a post-apocalyptic world overrun by zombies while facing threats from other humans.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/ng3cMtxYKt1OSQYqFlnKWnVsqNO.jpg' },
    { id: 235, title: 'Black Summer', type: 'series', imdbId: 'tt9184984', tmdbId: 88052, year: 2019, rating: '6.8', quality: 'HD', desc: 'A desperate mother searches for her daughter during the terrifying early days of a zombie apocalypse.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/d27fZpY8jSZDOs1k0JCL0RY0b94.jpg' },
    { id: 236, title: 'Z Nation', type: 'series', imdbId: 'tt3843152', tmdbId: 60735, year: 2014, rating: '6.7', quality: 'HD', desc: 'A ragtag group escorts the only survivor of a zombie bite across America to find a cure.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/yZevl2vHQgmosfwUdVNzviIfaWS.jpg' },
    { id: 237, title: 'iZombie', type: 'series', imdbId: 'tt3501584', tmdbId: 60625, year: 2015, rating: '7.8', quality: '4K', desc: 'A medical student turned zombie solves crimes by eating the brains of the dead.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/owhkU6KRqdXoUQpjV8uyZGPtX58.jpg' },
    { id: 238, title: 'Santa Clarita Diet', type: 'series', imdbId: 'tt5580540', tmdbId: 69372, year: 2017, rating: '7.8', quality: '4K', desc: 'A real estate agent turns into a zombie and develops a craving for human flesh.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/r63ogKm0AFoTHbNCQYYz9jjiDE2.jpg' },
    { id: 239, title: 'Daybreak', type: 'series', imdbId: 'tt8755220', tmdbId: 83478, year: 2019, rating: '6.6', quality: 'HD', desc: 'A teenage outcast searches for his lost love in a post-apocalyptic wasteland full of zombie-like creatures.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/AbnOGmAe7harXNwRAz7XywpHr8F.jpg' },
    { id: 240, title: 'Dangal', type: 'movie', category: 'bollywood', imdbId: 'tt5074352', tmdbId: 360814, year: 2016, rating: '8.4', quality: '4K', desc: 'A wrestler trains his daughters to become world-class athletes in this true story.', langs: ['Hindi'], poster: 'https://image.tmdb.org/t/p/w500/jLiA1WW3kL1K9lYfYmVj57RD74N.jpg' },
    { id: 241, title: '3 Idiots', type: 'movie', category: 'bollywood', imdbId: 'tt1187043', tmdbId: 20453, year: 2009, rating: '8.4', quality: '4K', desc: 'Two friends retrace their journey to find their long-lost college friend.', langs: ['Hindi'], poster: 'https://image.tmdb.org/t/p/w500/66A9MqXOyVFCssoloscw79z8Tew.jpg' },
    { id: 242, title: 'PK', type: 'movie', category: 'bollywood', imdbId: 'tt2338151', tmdbId: 297222, year: 2014, rating: '8.1', quality: '4K', desc: 'An alien stranded on Earth challenges blind faith and religious dogma.', langs: ['Hindi'], poster: 'https://image.tmdb.org/t/p/w500/z2x2Y4tncefsIU7h82gmUM5vnBJ.jpg' },
    { id: 243, title: 'Bajrangi Bhaijaan', type: 'movie', category: 'bollywood', imdbId: 'tt3863552', tmdbId: 348892, year: 2015, rating: '8.0', quality: '4K', desc: 'A devoted man embarks on a journey to reunite a mute girl with her family across the border.', langs: ['Hindi'], poster: 'https://image.tmdb.org/t/p/w500/vhlliI7HZZlWfo5d6CiyfBAGLrW.jpg' },
    { id: 244, title: 'Sultan', type: 'movie', category: 'bollywood', imdbId: 'tt4832640', tmdbId: 376812, year: 2016, rating: '7.9', quality: '4K', desc: 'A aging wrestler returns to the ring to reclaim his lost glory and his family.', langs: ['Hindi'], poster: 'https://image.tmdb.org/t/p/w500/oarT8LL2XE0aPU9kXqrD249Z4rM.jpg' },
    { id: 245, title: 'War', type: 'movie', category: 'bollywood', imdbId: 'tt7430722', tmdbId: 585268, year: 2019, rating: '7.3', quality: '4K', desc: 'An Indian soldier is tasked with tracking down his former mentor who has gone rogue.', langs: ['Hindi'], poster: 'https://image.tmdb.org/t/p/w500/yUtaHkL2SDIAZhRApZAyQrAXygn.jpg' },
    { id: 246, title: 'Pathaan', type: 'movie', category: 'bollywood', imdbId: 'tt12844910', tmdbId: 864692, year: 2023, rating: '7.5', quality: '4K', desc: 'An exiled RAW agent returns to India to stop a deadly terrorist plot.', langs: ['Hindi'], poster: 'https://image.tmdb.org/t/p/w500/arf00BkwvXo0CFKbaD9OpqdE4Nu.jpg' },
    { id: 247, title: 'Jawan', type: 'movie', category: 'bollywood', imdbId: 'tt15354916', tmdbId: 872906, year: 2023, rating: '7.9', quality: '4K', desc: 'A man driven by a promise takes on a corrupt system to fix societal wrongs.', langs: ['Hindi'], poster: 'https://image.tmdb.org/t/p/w500/mGiw8zAmHQwKBXDG1n7mQpT5kK1.jpg' },
    { id: 248, title: 'Animal', type: 'movie', category: 'bollywood', imdbId: 'tt13751694', tmdbId: 781732, year: 2023, rating: '7.7', quality: '4K', desc: 'A troubled son returns home and unleashes violence against those who threaten his family.', langs: ['Hindi'], poster: 'https://image.tmdb.org/t/p/w500/hr9rjR3J0xBBKmlJ4n3gHId9ccx.jpg' },
    { id: 249, title: 'Dhurandhar', type: 'movie', category: 'bollywood', imdbId: 'tt33014583', tmdbId: 1291608, year: 2025, rating: '6.5', quality: '4K', desc: 'A fearless spy navigates a web of deception and danger in this action thriller.', langs: ['Hindi'], poster: 'https://image.tmdb.org/t/p/w500/snBOuXDdhmTvlzMUvP9Em3Pp1u1.jpg' },
    { id: 250, title: 'Kingsman: The Secret Service', type: 'movie', imdbId: 'tt2802144', tmdbId: 207703, year: 2014, rating: '7.7', quality: '4K', desc: 'A street kid becomes a gentleman spy and joins a secret agency to stop a global threat.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/r6q9wZK5a2K51KFj4LWVID6Ja1r.jpg' },
    { id: 252, title: 'Mission: Impossible', type: 'movie', imdbId: 'tt0117060', tmdbId: 954, year: 1996, rating: '7.0', quality: '4K', desc: 'When Ethan Hunt discovers a mole in the CIA, he becomes the prime suspect and must clear his name.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/l5uxY5m5OInWpcExIpKG6AR3rgL.jpg' },
    { id: 253, title: 'Mission: Impossible II', type: 'movie', imdbId: 'tt0120755', tmdbId: 955, year: 2000, rating: '6.1', quality: '4K', desc: 'Agent Ethan Hunt races across Australia and Spain to stop a rogue IMF agent from releasing a deadly virus.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/hfnrual76gPeNFduhD4xzHWpfTw.jpg' },
    { id: 254, title: 'Mission: Impossible III', type: 'movie', imdbId: 'tt0346094', tmdbId: 956, year: 2006, rating: '6.8', quality: '4K', desc: 'Retired from active duty, Ethan Hunt faces his toughest foe yet: an arms dealer named Owen Davian.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/vKGYCpmQyV9uHybWDzXuII8Los5.jpg' },
    { id: 255, title: 'Mission: Impossible - Ghost Protocol', type: 'movie', imdbId: 'tt1229238', tmdbId: 56292, year: 2011, rating: '7.1', quality: '4K', desc: 'Ethan Hunt and his team race against time to track down a terrorist with Russian nuclear launch codes.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/eRZTGx7GsiKqPch96k27LK005ZL.jpg' },
    { id: 256, title: 'Mission: Impossible - Rogue Nation', type: 'movie', imdbId: 'tt2345759', tmdbId: 177677, year: 2015, rating: '7.2', quality: '4K', desc: 'Ethan and team take on their most impossible mission yet—eradicating The Syndicate, a rogue organization.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/fRJLXQBHK2wyznK5yZbO7vmsuVK.jpg' },
    { id: 257, title: 'Mission: Impossible - Fallout', type: 'movie', imdbId: 'tt6320628', tmdbId: 353081, year: 2018, rating: '7.5', quality: '4K', desc: 'When an IMF mission ends badly, the world faces dire consequences. Hunt must prevent a global catastrophe.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg' },
    { id: 258, title: 'Mission: Impossible - Dead Reckoning Part One', type: 'movie', imdbId: 'tt9603212', tmdbId: 575264, year: 2023, rating: '7.5', quality: '4K', desc: 'Ethan Hunt and his IMF team embark on their most dangerous mission: tracking down a terrifying new weapon.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg' },
    { id: 259, title: 'Mission: Impossible - The Final Reckoning', type: 'movie', imdbId: 'tt13977942', tmdbId: 575265, year: 2025, rating: '7.2', quality: '4K', desc: 'Hunt and team continue their search for the Entity, an AI that has infiltrated intelligence networks globally.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/z53D72EAOxGRqdr7KXXWp9dJiDe.jpg' },
    { id: 260, title: 'The Fast and the Furious', type: 'movie', imdbId: 'tt0232500', tmdbId: 9799, year: 2001, rating: '7.0', quality: '4K', desc: 'Undercover cop Brian O\'Conner infiltrates a street racing crew suspected of hijacking trucks.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/gqY0ITBgT7A82poL9jv851qdnIb.jpg' },
    { id: 261, title: '2 Fast 2 Furious', type: 'movie', imdbId: 'tt0322259', tmdbId: 584, year: 2003, rating: '6.5', quality: '4K', desc: 'Brian O\'Conner teams up with ex-con Roman Pearce to transport dirty money for a shady dealer.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/6nDZExrDKIXvSAghsFKVFRVJuSf.jpg' },
    { id: 262, title: 'The Fast and the Furious: Tokyo Drift', type: 'movie', imdbId: 'tt0463985', tmdbId: 9615, year: 2006, rating: '6.5', quality: '4K', desc: 'Sean Boswell heads to Tokyo and gets caught up in the underground world of drift racing.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/46xqGOwHbh2TH2avWSw3SMXph4E.jpg' },
    { id: 263, title: 'Fast & Furious', type: 'movie', imdbId: 'tt1013752', tmdbId: 13804, year: 2009, rating: '6.7', quality: '4K', desc: 'Dom Toretto and Brian O\'Conner reunite to confront a shared enemy in Los Angeles.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/lUtVoRukW7WNtUySwd8hWlByBds.jpg' },
    { id: 264, title: 'Fast Five', type: 'movie', imdbId: 'tt1596343', tmdbId: 51497, year: 2011, rating: '7.2', quality: '4K', desc: 'Brian and Dom pull one last job in Rio de Janeiro to gain their freedom from the law.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/gEfQjjQwY7fh5bI4GlG0RrBu7Pz.jpg' },
    { id: 265, title: 'Fast & Furious 6', type: 'movie', imdbId: 'tt1905041', tmdbId: 82992, year: 2013, rating: '6.8', quality: '4K', desc: 'Hobbs recruits Dom\'s crew to take down a team of mercenaries while Dom faces his past.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/thSmnRdrzPBBospIOJjLZBReqzo.jpg' },
    { id: 266, title: 'Furious 7', type: 'movie', imdbId: 'tt2820312', tmdbId: 168259, year: 2015, rating: '7.2', quality: '4K', desc: 'Deckard Shaw seeks revenge against Dom and his family for his comatose brother.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/ktofZ9Htrjiy0P6LEowsDaxd3Ri.jpg' },
    { id: 267, title: 'The Fate of the Furious', type: 'movie', imdbId: 'tt4630562', tmdbId: 337339, year: 2017, rating: '6.9', quality: '4K', desc: 'Dom is seduced into the world of crime and betrays those closest to him.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/dImWM7GJqryWJO9LHa3XQ8DD5NH.jpg' },
    { id: 268, title: 'F9', type: 'movie', imdbId: 'tt5433138', tmdbId: 385128, year: 2021, rating: '7.0', quality: '4K', desc: 'Dom and his crew face the most skilled assassin they\'ve ever encountered: his forsaken brother.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/deEmLILTPejEb6OGsXRJ5MCvyDW.jpg' },
    { id: 269, title: 'Fast X', type: 'movie', imdbId: 'tt13403046', tmdbId: 385687, year: 2023, rating: '7.0', quality: '4K', desc: 'Dom Toretto and his family confront the most lethal opponent fueled by blood revenge.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/fiVW06jE7z9YnO4trhaMEdclSiC.jpg' },
    { id: 277, title: 'Thunderbolts*', type: 'movie', imdbId: 'tt20969586', tmdbId: 986056, year: 2025, rating: '7.3', quality: '4K', desc: 'After finding themselves ensnared in a death trap, seven disillusioned castoffs must embark on a dangerous mission.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/hqcexYHbiTBfDIdDWxrxPtVndBX.jpg' },
    { id: 278, title: 'The Fantastic Four: First Steps', type: 'movie', imdbId: 'tt10676052', tmdbId: 617126, year: 2025, rating: '6.9', quality: '4K', desc: 'Marvel\'s First Family must protect Earth from the cosmic threat of Galactus and the Silver Surfer.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/nf5qaSEvyYSNeFH0YhSs5EsBLX9.jpg' },
    { id: 279, title: 'Mission: Impossible — The Final Reckoning', type: 'movie', imdbId: 'tt9603208', tmdbId: 575265, year: 2025, rating: '7.2', quality: '4K', desc: 'Ethan Hunt leads his team on their most dangerous mission yet to eliminate a rogue AI threat.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/iKPsC9EFUafRP9SrUznI61getVP.jpg' },
    { id: 280, title: 'How to Train Your Dragon', type: 'movie', imdbId: 'tt26743210', tmdbId: 1087192, year: 2025, rating: '7.9', quality: '4K', desc: 'On the rugged isle of Berk, Hiccup stands apart when he befriends Toothless, a feared Night Fury dragon.', langs: ['Hindi', 'English'], poster: 'https://image.tmdb.org/t/p/w500/53dsJ3oEnBhTBVMigWJ9tkA5bzJ.jpg' },
    { id: 281, title: 'Spider-Man: Brand New Day', type: 'movie', imdbId: 'tt22084616', tmdbId: 969681, year: 2026, rating: '7.9', quality: '4K', desc: 'Fighting crime full-time as Spider-Man in a world that doesn\'t remember him, Peter Parker faces a shocking new threat.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/iPOn6DinuVyLY17YM9mKuPofV08.jpg' },
    { id: 282, title: 'The Odyssey', type: 'movie', imdbId: 'tt33764258', tmdbId: 1368337, year: 2026, rating: '8.0', quality: '4K', desc: 'Odysseus embarks on a long and perilous journey home following the Trojan War.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/5rhTDKUhPYvpdQIijFIs5VoWsON.jpg' },
    { id: 283, title: 'Avatar Aang: The Last Airbender', type: 'movie', imdbId: 'tt18259538', tmdbId: 980431, year: 2026, rating: '9.3', quality: '4K', desc: 'Avatar Aang learns of an ancient power that could save his culture from extinction.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/3sgnSfNT27Bx5O5ukr7B26mhEQq.jpg' },
    { id: 284, title: 'Supergirl', type: 'movie', imdbId: 'tt8814476', tmdbId: 1081003, year: 2026, rating: '6.8', quality: '4K', desc: 'Kara Zor-El reluctantly joins forces on an epic, interstellar journey of vengeance and justice.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/1QCWdqzTfh2x9UylVpspIU6QTuM.jpg' },
    { id: 285, title: 'Toy Story 5', type: 'movie', imdbId: 'tt29355505', tmdbId: 1084244, year: 2026, rating: '7.4', quality: '4K', desc: 'Buzz, Woody, Jessie and the gang face the all-new threat to playtime.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/sfQtVlIHljToOwYjhe21KPGzZWK.jpg' },
    { id: 286, title: 'Masters of the Universe', type: 'movie', imdbId: 'tt0427340', tmdbId: 454639, year: 2026, rating: '7.2', quality: '4K', desc: 'Prince Adam must embrace his true destiny as He-Man to save Eternia.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/oRuyGUHdoaQxWP3SDfafGkStxTC.jpg' },
    { id: 287, title: 'Moana', type: 'movie', imdbId: 'tt27419466', tmdbId: 1108427, year: 2026, rating: '6.0', quality: '4K', desc: 'Teenage Moana answers the Ocean\'s call and voyages beyond the reef with demigod Maui.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/zKVgiv5qHCvCLT4A2ymJi5QeXDH.jpg' },
    { id: 288, title: 'Minions & Monsters', type: 'movie', imdbId: 'tt32890033', tmdbId: 1315772, year: 2026, rating: '6.4', quality: '4K', desc: 'The Minions conquered Hollywood, became movie stars, lost everything, and unleashed monsters.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/nz7i42yhLIJ4ve9JKgM6NthoLHO.jpg' },
    { id: 289, title: 'Evil Dead Burn', type: 'movie', imdbId: 'tt31170389', tmdbId: 1212763, year: 2026, rating: '7.9', quality: '4K', desc: 'Alice seeks solace with her husband\'s family, descendants of a researcher on demonic possession.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/uRxrNXQWkHoENm3nwVOZDYSCx2F.jpg' },
    { id: 290, title: 'Scary Movie', type: 'movie', imdbId: 'tt32093575', tmdbId: 1273221, year: 2026, rating: '6.5', quality: '4K', desc: 'Twenty-six years later, the Core Four are back in the killer\'s crosshairs.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/znHT8peERZRWG1ME3r0Db0EV8k8.jpg' },
    { id: 291, title: 'Obsession', type: 'movie', imdbId: 'tt37287335', tmdbId: 1339713, year: 2026, rating: '8.2', quality: '4K', desc: 'A hopeless romantic discovers some desires come at a dark, sinister price.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/bRwnj8WEKBCvmfeUNOukJPwB43K.jpg' },
    { id: 292, title: 'Colony', type: 'movie', imdbId: 'tt34385135', tmdbId: 1375646, year: 2026, rating: '8.1', quality: '4K', desc: 'A professor fights to survive when a mutating virus is released during a biotech conference.', langs: ['Korean', 'English'], poster: 'https://image.tmdb.org/t/p/w500/tN799oUR0f1gUKDYdMNrDaY7I51.jpg' },
    { id: 293, title: 'The Debt Collector', type: 'movie', imdbId: 'tt39749953', tmdbId: 1630409, year: 2026, rating: '7.7', quality: '4K', desc: 'An ex-debt collector returns to the underworld to protect victims of a violent organization.', langs: ['Thai', 'English'], poster: 'https://image.tmdb.org/t/p/w500/qADBUb5ybrkRVGZEFF8Z4RuOwys.jpg' },
    { id: 301, title: 'Daredevil: Born Again', type: 'series', imdbId: 'tt18923754', tmdbId: 202555, year: 2025, rating: '8.2', quality: '4K', desc: 'Matt Murdock, a blind lawyer with heightened abilities, is fighting for justice through his bustling law firm, while Wilson Fisk pursues his own agenda.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg' },
    { id: 302, title: 'Severance', type: 'series', imdbId: 'tt11280740', tmdbId: 95396, year: 2022, rating: '8.4', quality: '4K', desc: 'Mark leads a team of office workers whose memories have been surgically divided between their work and personal lives.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/pPHpeI2X1qEd1CS1SeyrdhZ4qnT.jpg' },
    { id: 303, title: 'The White Lotus', type: 'series', imdbId: 'tt13406094', tmdbId: 111803, year: 2021, rating: '7.6', quality: '4K', desc: 'Follow the exploits of various guests and employees at an exclusive tropical resort over the span of a week.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/gbSaK9v1CbcYH1ISgbM7XObD2dW.jpg' },
    { id: 304, title: 'Silo', type: 'series', imdbId: 'tt14688458', tmdbId: 125988, year: 2023, rating: '8.2', quality: '4K', desc: 'In a ruined and toxic future, thousands live in a giant silo deep underground. After its sheriff breaks a cardinal rule, residents die mysteriously.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/gMYZZvnkVNTqSVnVCphWbPXwWwb.jpg' },
    { id: 305, title: 'Yellowjackets', type: 'series', imdbId: 'tt11041332', tmdbId: 117488, year: 2021, rating: '7.4', quality: '4K', desc: 'A survival epic, psychological horror story and coming-of-age drama telling the saga of a team of high school girls soccer players.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/xRnGrn7Z7SC0KIBodocoU1QgDZF.jpg' },
    { id: 306, title: 'Arcane', type: 'series', imdbId: 'tt11126994', tmdbId: 94605, year: 2021, rating: '8.8', quality: '4K', desc: 'Amid the stark discord of twin cities Piltover and Zaun, two sisters fight on rival sides of a war between magic technologies.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg' },
    { id: 307, title: 'Shogun', type: 'series', imdbId: 'tt2788316', tmdbId: 126308, year: 2024, rating: '8.4', quality: '4K', desc: 'In Japan in the year 1600, at the dawn of a century-defining civil war, Lord Yoshii Toranaga is fighting for his life.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/7O4iVfOMQmdCSxhOg1WnzG1AgYT.jpg' },
    { id: 308, title: 'Fallout', type: 'series', imdbId: 'tt12637874', tmdbId: 106379, year: 2024, rating: '8.1', quality: '4K', desc: '200 years after the apocalypse, the gentle denizens of luxury underground bunkers are forced to return to the irradiated hellscape their ancestors left behind.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg' },
    { id: 309, title: 'The Mentalist', type: 'series', imdbId: 'tt1196946', tmdbId: 5920, year: 2008, rating: '8.2', quality: '4K', desc: 'Patrick Jane, a former celebrity psychic medium, uses his razor sharp skills of observation to solve serious crimes with the California Bureau of Investigation.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/acYXu4KaDj1NIkMgObnhe4C4a0T.jpg' },
    { id: 310, title: 'FROM', type: 'series', imdbId: 'tt9813792', tmdbId: 124364, year: 2022, rating: '7.7', quality: '4K', desc: 'Unravel the mystery of a nightmarish town that traps all who enter and threatens them with terrifying creatures at night.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/pRtJagIxpfODzzb0T0NAvZSzErC.jpg' },
    { id: 311, title: 'The Rookie', type: 'series', imdbId: 'tt7587890', tmdbId: 79744, year: 2018, rating: '8.0', quality: '4K', desc: 'Starting over isn\'t easy, especially for small-town guy John Nolan who, after a life-altering incident, is pursuing his dream of being an LAPD officer.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/70kTz0OmjjZe7zHvIDrq2iKW7PJ.jpg' },
    { id: 312, title: 'Backrooms', type: 'movie', imdbId: 'tt26657236', tmdbId: 1083381, year: 2026, rating: '6.7', quality: '4K', desc: 'A strange doorway appears in the basement of a furniture showroom.', langs: ['English'], poster: 'https://image.tmdb.org/t/p/w500/rhGx6E3qRNMgj3i5su2oukNHwIQ.jpg' }
];

const SOURCES = [
    { id: 'streamimdb', name: 'Source 1', url: 'https://streamimdb.ru/embed/', idType: 'imdb' },
    { id: 'vidsrc', name: 'Source 2', url: 'https://vidsrc.to/embed/', idType: 'imdb' },
    { id: 'superembed', name: 'Source 3', url: 'https://multiembed.mov/', idType: 'tmdb', sandbox: 'allow-scripts allow-same-origin allow-forms allow-presentation' },
    { id: 'cinesrc', name: 'Source 4', url: 'https://cinesrc.st/embed/', idType: 'tmdb' },
    { id: 'vidrift', name: 'Source 5', url: 'https://embed.vidrift.net/embed/', idType: 'tmdb' },
    { id: 'bingeapi', name: 'Source 6', url: 'https://bingeapi.st/embed/', idType: 'tmdb' }
];

const ROW_CONFIG = [
    { id: 'trending', title: 'Trending Now', type: null },
    { id: 'new', title: 'New Releases', type: null, filter: function(item) { return item.year >= 2025; } },
    { id: 'toprated', title: 'Top Rated', type: null, filter: function(item) { return parseFloat(item.rating) >= 8.2; } },
    { id: 'korean', title: 'K-Dramas & Korean', type: null, filter: function(item) { return item.langs.some(function(l) { return l === 'Korean'; }); } },
    { id: 'movies', title: 'Movies', type: 'movie' },
    { id: 'series', title: 'Web Series', type: 'series' },
    { id: 'classics', title: 'Classics', type: null, filter: function(item) { return item.year < 2000; } },
    { id: 'zombie', title: 'Zombies & Horror', type: null, filter: function(item) { return item.desc.toLowerCase().includes('zombie') || item.desc.toLowerCase().includes('infected') || item.desc.toLowerCase().includes('rage') || item.title === 'I Am Legend'; } },
    { id: 'bollywood', title: 'Bollywood', type: null, filter: function(item) { return item.category === 'bollywood'; } }
];

const HERO_DATA = [
    { id: 281, title: 'Spider-Man: Brand New Day', tag: 'NEW RELEASE', backdrop: 'https://image.tmdb.org/t/p/w780/qeQJx07rK2xm8SD2sJxFKhE7gs0.jpg', genre: 'Sci-Fi \u00b7 Action', rating: '7.9', year: 2026, duration: '2h 25m', desc: 'Fighting crime full-time as Spider-Man in a world that doesn\'t remember him, Peter Parker faces a shocking new threat.' },
    { id: 282, title: 'The Odyssey', tag: 'TRENDING', backdrop: 'https://image.tmdb.org/t/p/w780/RMXG8myu1aGlNUsRjtxzmpdMK0.jpg', genre: 'Adventure \u00b7 Action', rating: '8.0', year: 2026, duration: '2h 53m', desc: 'Odysseus embarks on a long and perilous journey home following the Trojan War.' },
    { id: 283, title: 'Avatar Aang: The Last Airbender', tag: 'TOP RATED', backdrop: 'https://image.tmdb.org/t/p/w780/ezbrL1dMymKQZw7mDEWa2ZTzN7d.jpg', genre: 'Animation \u00b7 Action', rating: '9.3', year: 2026, duration: '1h 45m', desc: 'Avatar Aang learns of an ancient power that could save his culture from extinction.' }
];

const GENRES = [
    { label: 'Action', img: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=500&h=200&fit=crop' },
    { label: 'Sci-Fi', img: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=500&h=200&fit=crop' },
    { label: 'Thriller', img: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=500&h=200&fit=crop' },
    { label: 'Drama', img: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&h=200&fit=crop' },
    { label: 'Horror', img: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=500&h=200&fit=crop' },
    { label: 'Crime', img: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=500&h=200&fit=crop' },
    { label: 'Fantasy', img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500&h=200&fit=crop' },
    { label: 'Comedy', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=200&fit=crop' }
];

const ROW_ICONS = {
    trending: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    'new': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    toprated: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    _default: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>'
};

const ITEMS_PER_LOAD = 10;
var currentSource = 0;
var currentEpisode = 1;
var currentSeason = 1;
var TMDB_API_KEY = '';
var TMDB_IMG_BASE = 'https://image.tmdb.org/t/p/w500';
var tmdbCache = {};
var vidsrcEpsCache = {};
var vidsrcEpsPending = {};
var currentFilter = 'all';
var currentItem = null;

/* ===== ROUTING ===== */
function slugify(text) {
    return text.toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
}

function setMovieUrl(item) {
    var slug = slugify(item.title);
    window.location.hash = '#/' + slug;
}

function findItemBySlug(slug) {
    return contentData.find(function(item) {
        return slugify(item.title) === slug;
    });
}

function handleRoute() {
    var hash = window.location.hash;
    if (hash && hash.startsWith('#/') && hash.length > 2) {
        var slug = hash.substring(2);
        var item = findItemBySlug(slug);
        if (item && (!currentItem || currentItem.id !== item.id)) {
            openWatch(item.id, item.type);
        }
    } else if (!hash || hash === '#') {
        if (currentItem) {
            goHome();
        }
    }
}

const rowCache = {};
const loadedCounts = {};

const homeView = document.getElementById('homeView');
const watchView = document.getElementById('watchView');
const categoryRows = document.getElementById('categoryRows');
const searchResults = document.getElementById('searchResults');
const searchHeader = document.getElementById('searchHeader');
const searchResultsTitle = document.getElementById('searchResultsTitle');
const searchClear = document.getElementById('searchClear');
const browseView = document.getElementById('browseView');
const videoFrame = document.getElementById('videoFrame');
const embedLoader = document.getElementById('embedLoader');
const embedError = document.getElementById('embedError');
const searchInput = document.getElementById('searchInput');
const navLinks = document.querySelectorAll('.nav-links a');
const backBtn = document.getElementById('backBtn');
const sourceBtn = document.getElementById('sourceBtn');
const fsBtn = document.getElementById('fsBtn');
const popBtn = document.getElementById('popBtn');
const watchTitle = document.getElementById('watchTitle');
const watchMetaTitle = document.getElementById('watchMetaTitle');
const watchMetaInfo = document.getElementById('watchMetaInfo');
const watchPoster = document.getElementById('watchPoster');
const watchMetaDesc = document.getElementById('watchMetaDesc');
const searchOverlay = document.getElementById('searchOverlay');
const searchOpenBtn = document.getElementById('searchOpenBtn');
const searchCloseBtn = document.getElementById('searchCloseBtn');
const heroSlides = document.getElementById('heroSlides');
const heroDots = document.getElementById('heroDots');
const genreGrid = document.getElementById('genreGrid');
const navbar = document.getElementById('navbar');
const siteFooter = document.getElementById('siteFooter');

/* ===== HERO CAROUSEL ===== */
var heroIndex = 0;
var heroTimer = null;

function buildHero() {
    if (!heroSlides || !heroDots) return;
    heroSlides.innerHTML = '';
    heroDots.innerHTML = '';

    HERO_DATA.forEach(function(slide, i) {
        var div = document.createElement('div');
        div.className = 'hero-slide' + (i === 0 ? ' active' : '');
        div.innerHTML =
            '<div class="hero-slide-bg"><img src="' + slide.backdrop + '" alt="' + slide.title + '"></div>'
            + '<div class="hero-scrim"></div>'
            + '<div class="hero-content">'
            + '<div class="hero-eyebrow">'
            + '<span class="hero-tag">' + slide.tag + '</span>'
            + '<span class="hero-quality">4K ULTRA HD</span>'
            + '</div>'
            + '<h1 class="hero-title">' + slide.title + '</h1>'
            + '<div class="hero-meta">'
            + '<span class="hero-rating"><svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> ' + slide.rating + '</span>'
            + '<span class="hero-meta-dot"></span>'
            + '<span class="hero-meta-item">' + slide.year + '</span>'
            + '<span class="hero-meta-dot"></span>'
            + '<span class="hero-meta-item">' + slide.duration + '</span>'
            + '<span class="hero-meta-dot"></span>'
            + '<span class="hero-meta-item">' + slide.genre + '</span>'
            + '</div>'
            + '<p class="hero-desc">' + slide.desc + '</p>'
            + '<div class="hero-actions">'
            + '<button class="hero-btn-play" onclick="openWatch(' + slide.id + ')"><svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg> PLAY NOW</button>'
            + '<button class="hero-btn-info" onclick="openWatch(' + slide.id + ')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg> MORE INFO</button>'
            + '</div>'
            + '</div>';
        heroSlides.appendChild(div);

        var dot = document.createElement('button');
        dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', function() { goToHeroSlide(i); });
        heroDots.appendChild(dot);
    });

    heroTimer = setInterval(function() {
        goToHeroSlide((heroIndex + 1) % HERO_DATA.length);
    }, 5000);
}

function goToHeroSlide(index) {
    var slides = heroSlides.querySelectorAll('.hero-slide');
    var dots = heroDots.querySelectorAll('.hero-dot');
    if (!slides.length) return;
    slides[heroIndex].classList.remove('active');
    dots[heroIndex].classList.remove('active');
    heroIndex = index;
    slides[heroIndex].classList.add('active');
    dots[heroIndex].classList.add('active');
    clearInterval(heroTimer);
    heroTimer = setInterval(function() {
        goToHeroSlide((heroIndex + 1) % HERO_DATA.length);
    }, 5000);
}

/* ===== TMDB ENRICHMENT ===== */
async function resolveImdbToTmdb(imdbId) {
    if (!TMDB_API_KEY) return null;
    if (tmdbCache[imdbId]) return tmdbCache[imdbId];
    try {
        var resp = await fetch('https://api.themoviedb.org/3/find/' + imdbId + '?api_key=' + TMDB_API_KEY + '&external_source=imdb_id');
        var data = await resp.json();
        var result = data.movie_results && data.movie_results[0] ? data.movie_results[0].id
            : data.tv_results && data.tv_results[0] ? data.tv_results[0].id
            : null;
        if (result) tmdbCache[imdbId] = result;
        return result;
    } catch (e) {
        return null;
    }
}

async function fetchTMDBMeta(tmdbId, type) {
    if (!TMDB_API_KEY) return null;
    var cacheKey = type + '_' + tmdbId;
    if (tmdbCache[cacheKey]) return tmdbCache[cacheKey];
    try {
        var endpoint = type === 'tv' ? 'tv' : 'movie';
        var resp = await fetch('https://api.themoviedb.org/3/' + endpoint + '/' + tmdbId + '?api_key=' + TMDB_API_KEY);
        var data = await resp.json();
        if (data && !data.status_code) {
            tmdbCache[cacheKey] = data;
            return data;
        }
        return null;
    } catch (e) {
        return null;
    }
}

function getSourceId(item) {
    var source = SOURCES[currentSource];
    if (source.idType === 'tmdb') {
        return item.tmdbId || item._tmdbId || null;
    }
    return item.imdbId;
}

async function enrichFromTMDB() {
    if (!TMDB_API_KEY) return;
    var updated = false;
    for (var i = 0; i < contentData.length; i++) {
        var item = contentData[i];
        var tmdbId = item.tmdbId;
        if (!tmdbId) {
            tmdbId = await resolveImdbToTmdb(item.imdbId);
            if (tmdbId) {
                item._tmdbId = tmdbId;
                updated = true;
            }
        }
        if (tmdbId) {
            var meta = await fetchTMDBMeta(tmdbId, item.type);
            if (meta && meta.overview) {
                item.desc = meta.overview;
                if (meta.vote_average) item.rating = meta.vote_average.toFixed(1);
                if (meta.poster_path) item.poster = TMDB_IMG_BASE + meta.poster_path;
                updated = true;
            }
        }
        await new Promise(function(r) { setTimeout(r, 250); });
    }
    if (updated) {
        Object.keys(rowCache).forEach(function(key) { delete rowCache[key]; });
        ROW_CONFIG.forEach(function(cfg) { renderRow(cfg.id); });
    }
}

/* ===== CARD BUILDING ===== */
function getItemsForRow(rowId) {
    if (rowCache[rowId]) return rowCache[rowId];
    var config = ROW_CONFIG.find(function(r) { return r.id === rowId; });
    if (!config) return [];
    var items;
    if (config.filter) {
        items = contentData.filter(config.filter);
    } else if (config.type) {
        items = contentData.filter(function(i) { return i.type === config.type; });
    } else {
        items = contentData.slice().sort(function() { return Math.random() - 0.5; });
    }
    rowCache[rowId] = items;
    return items;
}

function createCard(item) {
    var card = document.createElement('div');
    card.className = 'movie-card';
    card.dataset.id = item.id;
    card.dataset.type = item.type || 'movie';

    var langsHtml = item.langs.map(function(l) {
        return '<span class="lang">' + l + '</span>';
    }).join('');

    var cardInner = document.createElement('div');
    cardInner.className = 'card-inner';

    var hoverOverlay =
        '<div class="movie-hover-overlay">'
        + '<div class="movie-hover-actions">'
        + '<button class="hover-play-btn" onclick="event.stopPropagation();openWatch(' + item.id + ',\'' + item.type + '\')"><svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg></button>'
        + '</div>'
        + '<div class="movie-hover-info">'
        + '<div class="movie-hover-meta">'
        + '<span>' + item.year + '</span>'
        + '<span class="meta-dot"></span>'
        + '<span>' + (item.type === 'series' ? 'Series' : 'Movie') + '</span>'
        + '</div>'
        + '<div class="movie-hover-desc">' + item.desc + '</div>'
        + '<div class="movie-hover-langs">' + langsHtml + '</div>'
        + '</div>'
        + '</div>';

    cardInner.innerHTML =
        '<div class="movie-poster">'
        + '<img src="' + item.poster + '" alt="' + item.title + '" loading="lazy" onerror="this.nextElementSibling.style.display=\'flex\';this.style.display=\'none\';">'
        + '<div class="fallback-poster" style="display:none;"><div class="poster-label">' + item.title + '</div></div>'
        + '<span class="movie-quality-badge">' + (item.quality || 'HD') + '</span>'
        + hoverOverlay
        + '</div>';

    var cardBody = document.createElement('div');
    cardBody.className = 'movie-card-body';
    cardBody.innerHTML =
        '<div class="movie-card-title">' + item.title + '</div>'
        + '<div class="movie-card-meta">'
        + '<span class="movie-card-rating"><svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' + item.rating + '</span>'
        + '<span class="movie-card-year">' + item.year + ' · ' + (item.type === 'series' ? 'Series' : 'Movie') + '</span>'
        + '</div>';

    card.appendChild(cardInner);
    card.appendChild(cardBody);
    card.addEventListener('click', function() { openWatch(item.id, item.type); });
    return card;
}

/* ===== ROW LOADING & RENDERING ===== */
function loadMoreRow(rowId) {
    var allItems = getItemsForRow(rowId);
    var loaded = loadedCounts[rowId] || 0;
    if (loaded >= allItems.length) return;
    var track = document.getElementById('track-' + rowId);
    if (!track) return;
    var nextBatch = allItems.slice(loaded, loaded + ITEMS_PER_LOAD);
    nextBatch.forEach(function(item) {
        track.appendChild(createCard(item));
    });
    loadedCounts[rowId] = loaded + nextBatch.length;
}

function renderRow(rowId) {
    var allItems = getItemsForRow(rowId);
    var loaded = loadedCounts[rowId] || 0;
    var itemsToShow = allItems.slice(0, loaded);
    var track = document.getElementById('track-' + rowId);
    if (!track) return;
    track.innerHTML = '';
    itemsToShow.forEach(function(item) {
        track.appendChild(createCard(item));
    });
    requestAnimationFrame(function() { fillRow(rowId); });
}

function fillRow(rowId) {
    var track = document.getElementById('track-' + rowId);
    if (!track) return;
    var allItems = getItemsForRow(rowId);
    var loaded = loadedCounts[rowId] || 0;
    if (loaded >= allItems.length) return;
    if (track.scrollWidth > track.clientWidth + 20) return;
    loadMoreRow(rowId);
    requestAnimationFrame(function() { fillRow(rowId); });
}

function onRowScroll(rowId) {
    var track = document.getElementById('track-' + rowId);
    if (!track) return;
    var allItems = getItemsForRow(rowId);
    var loaded = loadedCounts[rowId] || 0;
    if (loaded >= allItems.length) return;
    var threshold = 200;
    var scrolledToEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - threshold;
    if (scrolledToEnd) {
        loadMoreRow(rowId);
    }
}

function scrollRow(rowId, direction) {
    var track = document.getElementById('track-' + rowId);
    if (!track) return;
    var card = track.querySelector('.movie-card');
    var scrollAmount = card ? card.offsetWidth * 3 + 8 * 3 : 600;
    track.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
}

/* ===== BUILD ROWS ===== */
function buildRows() {
    categoryRows.innerHTML = '';
    ROW_CONFIG.forEach(function(config) {
        loadedCounts[config.id] = ITEMS_PER_LOAD;
        var section = document.createElement('section');
        section.className = 'category-row';

        var header = document.createElement('div');
        header.className = 'row-header';

        var title = document.createElement('h3');
        title.className = 'row-title';

        var icon = ROW_ICONS[config.id] || ROW_ICONS._default;
        title.innerHTML = '<span class="row-icon">' + icon + '</span>' + config.title;
        header.appendChild(title);
        section.appendChild(header);

        var trackWrapper = document.createElement('div');
        trackWrapper.className = 'row-track-wrapper';

        var scrollLeft = document.createElement('button');
        scrollLeft.className = 'scroll-btn left';
        scrollLeft.setAttribute('aria-label', 'Scroll left');
        scrollLeft.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>';

        var scrollRight = document.createElement('button');
        scrollRight.className = 'scroll-btn right';
        scrollRight.setAttribute('aria-label', 'Scroll right');
        scrollRight.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>';

        scrollLeft.addEventListener('click', function() { scrollRow(config.id, -1); });
        scrollRight.addEventListener('click', function() { scrollRow(config.id, 1); });

        trackWrapper.appendChild(scrollLeft);
        trackWrapper.appendChild(scrollRight);

        var track = document.createElement('div');
        track.className = 'row-track';
        track.id = 'track-' + config.id;
        track.addEventListener('scroll', function() { onRowScroll(config.id); });

        trackWrapper.appendChild(track);
        section.appendChild(trackWrapper);
        categoryRows.appendChild(section);

        renderRow(config.id);
    });
}

/* ===== GENRE GRID ===== */
function buildGenreGrid() {
    if (!genreGrid) return;
    genreGrid.innerHTML = '';
    GENRES.forEach(function(genre) {
        var card = document.createElement('div');
        card.className = 'genre-card';
        card.innerHTML =
            '<div class="genre-card-bg"><img src="' + genre.img + '" alt="' + genre.label + '" loading="lazy"></div>'
            + '<div class="genre-card-gradient"></div>'
            + '<div class="genre-card-label">' + genre.label.toUpperCase() + '</div>';
        card.addEventListener('click', function() {
            searchInput.value = genre.label;
            openSearchOverlay();
            renderSearchResults(genre.label);
        });
        genreGrid.appendChild(card);
    });
}

/* ===== SEARCH OVERLAY ===== */
function openSearchOverlay() {
    if (searchOverlay) {
        searchOverlay.classList.add('active');
        document.documentElement.classList.add('lock-scroll');
        var resultsEl = document.querySelector('.search-overlay-results');
        if (resultsEl) resultsEl.scrollTop = 0;
        setTimeout(function() { searchInput.focus(); }, 100);
    }
}

function closeSearchOverlay() {
    if (searchOverlay) {
        searchOverlay.classList.remove('active');
        document.documentElement.classList.remove('lock-scroll');
        searchInput.value = '';
        searchResults.innerHTML = '';
        searchHeader.classList.add('hidden');
    }
}

function renderSearchResults(query) {
    var q = query.toLowerCase().trim();
    if (!q) {
        searchResults.innerHTML = '';
        searchHeader.classList.add('hidden');
        return;
    }

    var matches = contentData.filter(function(item) {
        return item.title.toLowerCase().includes(q)
            || item.desc.toLowerCase().includes(q)
            || item.langs.some(function(l) { return l.toLowerCase().includes(q); })
            || item.type.includes(q);
    });

    searchResultsTitle.textContent = 'Results for "' + query + '"' + (matches.length ? ' (' + matches.length + ')' : '');
    searchHeader.classList.remove('hidden');
    searchResults.innerHTML = '';
    var resultsEl = document.querySelector('.search-overlay-results');
    if (resultsEl) resultsEl.scrollTop = 0;

    if (matches.length === 0) {
        searchResults.innerHTML = '<div class="no-results"><p class="no-results-title">No results found</p><p class="no-results-sub">Try a different title, genre, or keyword.</p></div>';
        return;
    }

    matches.forEach(function(item) {
        searchResults.appendChild(createCard(item));
    });
}

/* ===== WATCH / PLAYER ===== */
function buildEmbedUrl(item) {
    var source = SOURCES[currentSource];
    var id = getSourceId(item);
    if (!id) {
        embedError.textContent = 'No ID available for this source. Try switching to another source.';
        embedError.classList.remove('hidden');
        return '';
    }
    if (source.id === 'cinesrc') {
        if (item.type === 'series') {
            return source.url + 'tv/' + id + '?s=' + currentSeason + '&e=' + currentEpisode;
        }
        return source.url + 'movie/' + id;
    }
    if (source.id === 'superembed') {
        var seUrl = source.url + '?video_id=' + encodeURIComponent(id) + '&tmdb=1';
        if (item.type === 'series') {
            seUrl += '&s=' + currentSeason + '&e=' + currentEpisode;
        }
        return seUrl;
    }
    var embedUrl = item.type === 'series'
        ? source.url + 'tv/' + id + '/' + currentSeason + '/' + currentEpisode
        : source.url + 'movie/' + id;
    if (source.id === 'vidrift') return embedUrl + '?brandColor=ff6b2c';
    if (source.id === 'bingeapi') return embedUrl + '?color=ff6b2c';
    return embedUrl;
}

function openWatch(id, type) {
    var item = contentData.find(function(i) { return i.id === id; });
    if (!item) {
        item = { id: id, title: 'Movie', type: type || 'movie', year: '', rating: '', quality: '4K', desc: '', langs: ['English'], poster: '', imdbId: '', tmdbId: id };
    }

    closeSearchOverlay();

    currentItem = item;
    setMovieUrl(item);
    currentEpisode = 1;
    currentSeason = 1;
    sourceBtn.textContent = SOURCES[currentSource].name;
    watchMetaTitle.textContent = item.title + (item.year ? ' (' + item.year + ')' : '');
    watchTitle.textContent = 'Now Playing - ' + item.title;
    if (watchPoster) {
        watchPoster.innerHTML = item.poster ? '<img src="' + item.poster + '" alt="' + item.title + '">' : '';
        watchPoster.classList.toggle('hidden', !item.poster);
    }
    if (watchMetaDesc) watchMetaDesc.textContent = item.desc || '';
    watchMetaInfo.innerHTML = (item.year ? '<span class="meta-chip">' + item.year + '</span>' : '')
        + (item.rating ? '<span class="meta-chip"><svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' + item.rating + '</span>' : '')
        + (item.quality ? '<span class="meta-chip meta-chip-quality">' + item.quality + '</span>' : '')
        + '<span class="meta-chip meta-chip-type">' + (item.type === 'movie' ? 'Movie' : 'Series') + '</span>';

    homeView.classList.add('hidden');
    watchView.classList.remove('hidden');
    if (siteFooter) siteFooter.classList.add('hidden');
    embedError.textContent = '';
    embedError.classList.add('hidden');
    updateEpisodeVisibility();
    loadPlayer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function applyPlayerPolicy() {
    var source = SOURCES[currentSource];
    if (source.sandbox) {
        videoFrame.setAttribute('sandbox', source.sandbox);
    } else {
        videoFrame.removeAttribute('sandbox');
    }
}

function loadPlayer() {
    if (!currentItem) return;
    var url = buildEmbedUrl(currentItem);
    if (!url) return;
    applyPlayerPolicy();
    videoFrame.src = url;
    embedLoader.classList.remove('hidden');
    embedError.classList.add('hidden');
}

function goHome() {
    watchView.classList.add('hidden');
    homeView.classList.remove('hidden');
    if (siteFooter) siteFooter.classList.remove('hidden');
    videoFrame.src = '';
    currentItem = null;
    history.replaceState(null, '', window.location.pathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getVidsrcEps(item) {
    if (!item || !item.imdbId) return Promise.resolve(null);
    var imdbId = item.imdbId;
    if (vidsrcEpsCache[imdbId]) return Promise.resolve(vidsrcEpsCache[imdbId]);
    if (vidsrcEpsPending[imdbId]) return vidsrcEpsPending[imdbId];
    var url = 'https://data.vidsrc.sh/api.php?type=tv&imdb=' + encodeURIComponent(imdbId);
    var req = fetch(url, { credentials: 'omit' })
        .then(function(resp) { return resp.json(); })
        .then(function(data) {
            var eps = data && data.data && data.data.eps;
            delete vidsrcEpsPending[imdbId];
            if (eps && typeof eps === 'object' && Object.keys(eps).length) {
                vidsrcEpsCache[imdbId] = eps;
                return eps;
            }
            return null;
        })
        .catch(function() {
            delete vidsrcEpsPending[imdbId];
            return null;
        });
    vidsrcEpsPending[imdbId] = req;
    return req;
}

function getEpsSeasons(eps) {
    if (!eps) return [];
    return Object.keys(eps).map(Number).filter(function(n) { return !isNaN(n); }).sort(function(a, b) { return a - b; });
}

function getEpsForSeason(eps, season) {
    if (!eps) return [];
    var arr = eps[String(season)] || eps[season] || [];
    return arr.map(Number).filter(function(n) { return !isNaN(n); }).sort(function(a, b) { return a - b; });
}

function applyEpsBounds(eps) {
    var seasons = getEpsSeasons(eps);
    if (!seasons.length) return;
    if (seasons.indexOf(currentSeason) === -1) {
        currentSeason = seasons[0];
        currentEpisode = 1;
    }
    var epsList = getEpsForSeason(eps, currentSeason);
    if (!epsList.length) {
        currentEpisode = 1;
    } else if (epsList.indexOf(currentEpisode) === -1) {
        currentEpisode = epsList[0];
    }
}

function renderEpisodes() {
    var container = document.getElementById('episodeList');
    if (!container) return;
    container.innerHTML = '';
    var eps = currentItem ? vidsrcEpsCache[currentItem.imdbId] : null;
    var list = getEpsForSeason(eps, currentSeason);
    list.forEach(function(ep) {
        var btn = document.createElement('button');
        btn.className = 'episode-btn' + (ep === currentEpisode ? ' active' : '');
        btn.textContent = ep;
        btn.dataset.episode = ep;
        btn.addEventListener('click', function() { selectEpisode(parseInt(this.dataset.episode, 10)); });
        container.appendChild(btn);
    });
}

function selectEpisode(num) {
    currentEpisode = num;
    renderEpisodes();
    if (currentItem) {
        embedLoader.classList.remove('hidden');
        embedError.classList.add('hidden');
        loadPlayer();
    }
}

function renderSeasonSelector() {
    var select = document.getElementById('seasonSelect');
    if (!select) return;
    var eps = currentItem ? vidsrcEpsCache[currentItem.imdbId] : null;
    var seasons = getEpsSeasons(eps);
    select.innerHTML = '';
    seasons.forEach(function(s) {
        var opt = document.createElement('option');
        opt.value = s;
        opt.textContent = 'Season ' + s;
        select.appendChild(opt);
    });
    select.value = String(currentSeason);
}

function setEpisodesLoading(loading) {
    var list = document.getElementById('episodeList');
    var picker = document.querySelector('.season-picker');
    if (picker) picker.classList.toggle('hidden', loading);
    if (loading && list) {
        list.innerHTML = '<span class="episode-loading">Loading episodes...</span>';
    }
}

function updateEpisodeVisibility() {
    var el = document.getElementById('episodeSelector');
    if (!el) return;
    var show = currentItem && currentItem.type === 'series';
    if (!show) {
        el.classList.add('hidden');
        return;
    }
    el.classList.remove('hidden');
    var item = currentItem;
    var cached = vidsrcEpsCache[item.imdbId];
    if (cached) {
        applyEpsBounds(cached);
        renderSeasonSelector();
        renderEpisodes();
        return;
    }
    setEpisodesLoading(true);
    getVidsrcEps(item).then(function(eps) {
        if (!currentItem || currentItem.imdbId !== item.imdbId) return;
        if (!eps) {
            el.classList.add('hidden');
            return;
        }
        setEpisodesLoading(false);
        var prevSeason = currentSeason;
        var prevEpisode = currentEpisode;
        applyEpsBounds(eps);
        renderSeasonSelector();
        renderEpisodes();
        if (prevSeason !== currentSeason || prevEpisode !== currentEpisode) {
            loadPlayer();
        }
    });
}

function handleFilter(filter) {
    currentFilter = filter;
    navLinks.forEach(function(link) {
        link.classList.toggle('active', link.dataset.filter === filter);
    });

    var rows = categoryRows.querySelectorAll('.category-row');
    rows.forEach(function(row) {
        var track = row.querySelector('.row-track');
        if (!track) return;
        var rowId = track.id.replace('track-', '');
        var config = ROW_CONFIG.find(function(r) { return r.id === rowId; });
        if (filter === 'all') {
            row.style.display = '';
        } else if (config && config.type === filter) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

/* ===== EVENT LISTENERS ===== */
videoFrame.addEventListener('load', function() { embedLoader.classList.add('hidden'); });
videoFrame.addEventListener('error', function() {
    embedLoader.classList.add('hidden');
    embedError.textContent = 'Failed to load video from ' + SOURCES[currentSource].name + '. Try another source.';
    embedError.classList.remove('hidden');
});

backBtn.addEventListener('click', goHome);

fsBtn.addEventListener('click', function() {
    var wrap = document.querySelector('.watch-player-wrap');
    if (!document.fullscreenElement && !document.webkitFullscreenElement && !document.mozFullScreenElement) {
        if (wrap && wrap.requestFullscreen) {
            wrap.requestFullscreen().catch(function(){});
        } else if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(function(){});
        } else if (document.documentElement.webkitRequestFullscreen) {
            document.documentElement.webkitRequestFullscreen();
        } else if (document.documentElement.mozRequestFullScreen) {
            document.documentElement.mozRequestFullScreen();
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen().catch(function(){});
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        }
    }
});

popBtn.addEventListener('click', function() {
    if (currentItem) {
        var url = buildEmbedUrl(currentItem);
        if (url) window.open(url, '_blank');
    }
});

sourceBtn.addEventListener('click', function() {
    currentSource = (currentSource + 1) % SOURCES.length;
    sourceBtn.textContent = SOURCES[currentSource].name;
    if (currentItem) {
        updateEpisodeVisibility();
        embedError.textContent = '';
        embedError.classList.add('hidden');
        loadPlayer();
    }
});

var seasonSelect = document.getElementById('seasonSelect');
if (seasonSelect) {
    seasonSelect.addEventListener('change', function() {
        currentSeason = parseInt(this.value, 10) || 1;
        var eps = currentItem ? vidsrcEpsCache[currentItem.imdbId] : null;
        var list = getEpsForSeason(eps, currentSeason);
        currentEpisode = list.length ? list[0] : 1;
        renderEpisodes();
        if (currentItem) {
            embedLoader.classList.remove('hidden');
            embedError.classList.add('hidden');
            loadPlayer();
        }
    });
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        if (searchOverlay && searchOverlay.classList.contains('active')) {
            closeSearchOverlay();
        } else if (!watchView.classList.contains('hidden')) {
            goHome();
        }
    }
});

searchOpenBtn.addEventListener('click', openSearchOverlay);
searchCloseBtn.addEventListener('click', closeSearchOverlay);

searchInput.addEventListener('input', function() {
    renderSearchResults(searchInput.value);
});

searchInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') { e.preventDefault(); renderSearchResults(searchInput.value); }
});

searchClear.addEventListener('click', function() {
    searchInput.value = '';
    searchResults.innerHTML = '';
    searchHeader.classList.add('hidden');
    searchInput.focus();
});

navLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        closeSearchOverlay();
        if (searchOverlay) searchOverlay.classList.remove('active');
        goHome();
        handleFilter(link.dataset.filter);
    });
});

document.getElementById('logoLink').addEventListener('click', function(e) {
    e.preventDefault();
    closeSearchOverlay();
    goHome();
    handleFilter('all');
});

/* ===== THEME TOGGLE ===== */
var savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
}

document.getElementById('themeToggle').addEventListener('click', function() {
    var loader = document.getElementById('themeLoader');
    loader.classList.add('active');
    setTimeout(function() {
        var html = document.documentElement;
        if (html.getAttribute('data-theme') === 'light') {
            html.removeAttribute('data-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            html.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
        setTimeout(function() { loader.classList.remove('active'); }, 250);
    }, 300);
});

/* ===== NAVBAR SCROLL EFFECT ===== */
var lastScrollY = 0;
window.addEventListener('scroll', function() {
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    lastScrollY = window.scrollY;
});

/* ===== PAGE LOADER ===== */
function hideLoader() {
    var loader = document.getElementById('pageLoader');
    if (loader && !loader.classList.contains('fade-out')) {
        loader.classList.add('fade-out');
        setTimeout(function() { if (loader) loader.style.display = 'none'; }, 700);
    }
}

var minLoaderTimer = setTimeout(hideLoader, 2500);
window.addEventListener('load', function() {
    clearTimeout(minLoaderTimer);
    setTimeout(hideLoader, 400);
});

/* ===== RESIZE HANDLER ===== */
var resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        ROW_CONFIG.forEach(function(cfg) { fillRow(cfg.id); });
    }, 300);
});

/* ===== CINESRC POSTMESSAGE LISTENER ===== */
window.addEventListener('message', function(e) {
    if (e.origin !== 'https://cinesrc.st') return;
    var data;
    try { data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (err) { return; }
    if (!data || !data.type) return;

    if (data.type === 'cinesrc:ready') {
        embedLoader.classList.add('hidden');
    }
    if (data.type === 'cinesrc:error') {
        embedLoader.classList.add('hidden');
        embedError.textContent = 'Stream error: ' + (data.error || 'Unknown error');
        embedError.classList.remove('hidden');
    }
    if (data.type === 'cinesrc:timeupdate' && data.currentTime !== undefined) {
        var elapsed = formatTime(data.currentTime);
        var total = formatTime(data.duration);
        var timeEl = document.getElementById('playerTime');
        if (timeEl) timeEl.textContent = elapsed + ' / ' + total;
    }
    if (data.type === 'cinesrc:nextepisode' && data.season && data.episode) {
        if (!data.internalNavigation) {
            currentSeason = data.season;
            currentEpisode = data.episode;
            if (currentItem) {
                renderSeasonSelector();
                renderEpisodes();
                loadPlayer();
            }
        }
    }
});

function formatTime(s) {
    if (!s || isNaN(s)) return '0:00';
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var sec = Math.floor(s % 60);
    if (h > 0) return h + ':' + (m < 10 ? '0' : '') + m + ':' + (sec < 10 ? '0' : '') + sec;
    return m + ':' + (sec < 10 ? '0' : '') + sec;
}

function sendCinesrcCommand(command, args) {
    if (SOURCES[currentSource].id !== 'cinesrc') return;
    if (!videoFrame.contentWindow) return;
    videoFrame.contentWindow.postMessage({
        type: 'cinesrc:command',
        command: command,
        args: args || []
    }, 'https://cinesrc.st');
}

/* ===== VIDRIFT POSTMESSAGE LISTENER ===== */
window.addEventListener('message', function(e) {
    if (e.origin !== 'https://embed.vidrift.net') return;
    var data = e.data;
    if (!data || typeof data !== 'object' || data.type !== 'vidrift:episode') return;
    if (!currentItem || SOURCES[currentSource].id !== 'vidrift') return;
    if (!data.season || !data.episode) return;
    currentSeason = parseInt(data.season, 10) || 1;
    currentEpisode = parseInt(data.episode, 10) || 1;
    renderSeasonSelector();
    renderEpisodes();
});

/* ===== INIT ===== */
buildHero();
buildRows();
buildGenreGrid();
handleFilter('all');
enrichFromTMDB();

window.addEventListener('hashchange', handleRoute);
handleRoute();
